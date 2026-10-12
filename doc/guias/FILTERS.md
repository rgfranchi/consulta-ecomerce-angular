[INDEX](../INDEX.md)

# FILTERS.md — Arquitetura de Filtros em Cascata

> Documento de referencia da arquitetura de filtros em cascata do projeto.
> Descreve o fluxo entre as classes, o papel de cada uma e como estender.

---

## 1. Visao geral

Os filtros sao **cascata imperativa**: cada nivel so aparece quando o nivel
anterior tem uma selecao valida. As requisicoes sao disparadas **manualmente**
quando o usuario interage — sem reatividade automatica.

**Niveis atuais (ordem da cascata):**

    brand -> category -> phase -> granularity -> weight

**Cascata resiliente:** se um nivel retornar vazio, o proximo nivel com dados
e carregado no lugar. O usuario nunca fica travado.

---

## 2. Fluxo entre as classes

    ┌─────────────────────────────────────────────────────────────────────┐
    │                        filters.json + filters.ts                    │
    │  Fonte unica de verdade. Array com { key, label, type } por nivel.  │
    │  Adicionar/remover/reordenar um nivel = editar SO este arquivo.     │
    └─────────────────────────────────────────────────────────────────────┘
                                  │
                                  │ lido por
                                  ▼
    ┌─────────────────────────────────────────────────────────────────────┐
    │                         FilterConfigService                         │
    │  Le o JSON + tipos derivados. Expoe:                                │
    │  - filters: readonly FilterDefinition[]                             │
    │  - getDefinition(key)                                               │
    │  - getIcon / getImage / isShowLabel                                 │
    └─────────────────────────────────────────────────────────────────────┘
                                  │
                                  │ observado por
                                  ▼
    ┌─────────────────────────────────────────────────────────────────────┐
    │                          FilterState                                │
    │  Guarda a selecao atual de cada nivel como signal.                  │
    │                                                                     │
    │  - signals: Map<FilterKey, Signal<string | null>>                   │
    │  - queryUntil: Map<FilterKey, Signal<string>>                       │
    │      Query string com apenas os niveis ANTERIORES.                  │
    │  - queryString: Signal<string>                                      │
    │      Query string completa (filtros + page + size).                 │
    │  - page, size (paginacao)                                           │
    │  - select(key, value): atualiza e limpa niveis posteriores.         │
    └─────────────────────────────────────────────────────────────────────┘
                                  │
                                  │ consultado por
                                  ▼
    ┌─────────────────────────────────────────────────────────────────────┐
    │                           FilterApi                                 │
    │  HTTP simples. Retorna Observable<FilterOption[]> por nivel.        │
    │                                                                     │
    │  getOptions(key, query) -> Observable<FilterOption[]>               │
    │                                                                     │
    │  NAO usa httpResource. A cascata e imperativa.                      │
    └─────────────────────────────────────────────────────────────────────┘
                                  │
                                  │ usado por
                                  ▼
    ┌─────────────────────────────────────────────────────────────────────┐
    │                        FilterPanel                                  │
    │  Componente que renderiza os botoes em cascata.                     │
    │                                                                     │
    │  Estado local:                                                      │
    │  - options: signal<Map<FilterKey, FilterOption[]>>                  │
    │  - loading: signal<Set<FilterKey>>                                  │
    │                                                                     │
    │  Metodos:                                                           │
    │  - loadLevel(key, query): busca um nivel. Se vazio, pula para o     │
    │    proximo (recursao).                                              │
    │  - onOptionSelected(key, option): chamado quando o usuario clica.   │
    └─────────────────────────────────────────────────────────────────────┘
                                  │
                                  │ renderizado por
                                  ▼
    ┌─────────────────────────────────────────────────────────────────────┐
    │                        FilterPanel.html                             │
    │  @for (filter of filters) {                                         │
    │    @if (isVisible(filter.key)) {                                    │
    │      @for (option of optionsOf(filter.key)) {                       │
    │        <app-filter-option-button ... />                             │
    │      }                                                              │
    │    }                                                                │
    │  }                                                                  │
    └─────────────────────────────────────────────────────────────────────┘

---

## 3. Fluxo de uma selecao

Exemplo: usuario escolhe `Premier` em Marca.

    1. onOptionSelected('brand', premier)
            │
            ▼
    2. filterState.select('brand', 'premier')
       - writableSignals.brand.set('premier')
       - limpa category, phase, granularity, weight
       - reseta page = 0
            │
            ▼
    3. clearOptionsFrom('brand')
       - remove do Map as opcoes de category, phase, granularity, weight
            │
            ▼
    4. loadLevel('category', 'brand=premier')
       - setLoading('category', true)
       - filterApi.getOptions('category', 'brand=premier')
       - .subscribe()
            │
            ▼
    5. Resposta: [racao-seca, petiscos]
       - setOptions('category', [...])
       - options.length > 0 -> para
       - setLoading('category', false)
            │
            ▼
    6. Template re-renderiza
       - category visivel
       - phase, granularity, weight ainda nao

---

## 3b. Fluxo de fallback (nivel vazio)

Exemplo: usuario escolhe `Whiskas` (que nao tem categoria).

    1. loadLevel('category', 'brand=whiskas')
            │
            ▼
    2. Resposta: [] (vazio)
       - setOptions('category', [])
       - options.length === 0 -> PULA
            │
            ▼
    3. nextKey('category') = 'phase'
       - loadLevel('phase', 'brand=whiskas')
            │
            ▼
    4. Resposta: [adulto]
       - setOptions('phase', [adulto])
       - options.length > 0 -> para
            │
            ▼
    5. Template re-renderiza
       - category NAO aparece (sem opcoes)
       - phase APARECE com dados

---

## 4. Por que imperativo em vez de reativo

**Antes (reativo com httpResource):** cada nivel tinha um httpResource que reagia
automaticamente ao queryUntil. Quando o usuario selecionava algo, todos os
resources reevaluavam — causando requisicoes duplicadas e complexidade.

**Depois (imperativo com Map):** o `loadLevel` controla exatamente o que e
buscado. Sem reatividade automatica. Sem requisicoes duplicadas.

**Vantagens:**

- Codigo mais simples e legivel.
- Facil de debugar (o fluxo e linear).
- Facil de testar (metodos puros).
- Fallback da cascata e trivial (recursao).

**Desvantagens:**

- Precisa gerenciar loading manualmente.
- Precisa gerenciar erros manualmente.

---

## 5. Regras criticas (aprendidas com bugs reais)

### 5.1 Signals separados, NAO um signal<Record>

    // Errado
    readonly selections = signal<Record<FilterKey, string | null>>({ ... });

    // Correto
    private readonly writableSignals = new Map<FilterKey, WritableSignal<string | null>>();

**Motivo:** um computed que le um signal<Record> depende do **Record inteiro**.
Mudar `brand` faz o computed do `phase` recalcular, mesmo que `phase` nao leia
`brand` diretamente.

### 5.2 computed NUNCA dentro de metodo

    // Errado
    selectSignal(key) {
      return computed(() => this.selections()[key]);
    }

    // Correto
    readonly signals = new Map<FilterKey, Signal<string | null>>();
    // criado uma vez no construtor

**Sintoma da violacao:** requisicoes HTTP duplicadas, computed reevaluando.

### 5.3 Cancelamento de requisicao

Ao clicar rapidamente em opcoes diferentes, uma requisicao anterior pode
"atrasar" e sobrescrever a nova. Solucao: guardar a subscription atual e
**cancelar antes de iniciar nova**.

    onOptionSelected(key, option) {
      this.pendingRequest?.unsubscribe();   // cancela anterior
      // ... dispara nova
    }

**Importante:** usar `finalize` no lugar de `complete` — `complete` NAO
dispara quando a subscription e cancelada.

### 5.4 Loading e disabled

Enquanto qualquer nivel estiver carregando, **todos os botoes ficam
desabilitados** (previne cliques loucos):

    readonly isAnyLoading = computed(() => this.loading().size > 0);

O `FilterOptionButton` recebe `[disabled]` e combina com `!option().enabled`.

### 5.5 queryUntil so considera niveis anteriores

    readonly queryUntil: Map<FilterKey, Signal<string>>;
    // queryUntil.get('phase')() = "brand=premier&category=racao-seca"

**Motivo:** cada nivel so deve considerar os filtros dos niveis ANTERIORES.
Se `phase` reagisse a `granularity`, faria requisicao sem sentido.

clear---

## 6. Como adicionar um novo nivel

**Cenario:** adicionar filtro "Sabor" (flavor).

### Passo 1 — Editar `filters.ts`

    export const FILTERS_CONFIG = {
      filters: [
        { key: 'brand',       label: 'Marca' },
        { key: 'category',    label: 'Categoria' },
        { key: 'phase',       label: 'Fase' },
        { key: 'granularity', label: 'Granularidade' },
        { key: 'weight',      label: 'Peso' },
        { key: 'flavor',      label: 'Sabor' },   // <- nova linha
      ],
      // ...
    };

### Passo 2 — Adicionar ao FilterKey

    export type FilterKey = 'brand' | 'category' | 'phase' | 'granularity' | 'weight' | 'flavor';

### Passo 3 — Pronto.

- `FilterState` cria o signal automaticamente.
- `FilterPanel` renderiza o novo nivel em cascata.
- `loadLevel` reconhece o novo nivel (usa `nextKey`).

### Passo 4 — (Opcional) Mock server

Adicionar dados em `mock-server/data/filter_product.json`:

    { "brand": "...", "flavor": "frango", ... }

---

## 7. Como reordenar niveis

Mover a linha em `filters.ts`. Pronto.

**Atencao:** o mock server filtra por chave, nao por ordem. Reordenar no front
NAO quebra o mock.

---

## 8. Como remover um nivel

Apagar a linha em `filters.ts` e do `FilterKey`. Pronto.

---

## 9. Limitacoes conhecidas

| Limitacao | Impacto | Mitigacao |
|---|---|---|
| Sem debounce | Multiplas requisicoes se o usuario clicar rapido | Ja mitigado com disabled durante loading |
| Sem cache | Cada clique no filtro refaz requisicao | Aceitavel no mock |
| Mock server sem ordenacao | Front recebe dados na ordem do arquivo | Backend real ordenara |

---

## 10. Arquivos envolvidos

| Arquivo | Papel |
|---|---|
| `features/products/config/filters.ts` | Fonte unica de verdade dos niveis |
| `features/products/models/filter-key.ts` | Tipos: FilterKey, FilterType, FilterDefinition |
| `features/products/models/filter-option.ts` | Shape de uma opcao |
| `features/products/services/filter-config.ts` | Le o JSON + expoe tipos e midia |
| `features/products/services/filter-state.ts` | Signals + queries (reativo) |
| `features/products/services/filter-api.ts` | HTTP por nivel (imperativo) |
| `features/products/components/filter-panel/` | Componente do painel |
| `features/products/components/filter-option-button/` | Botao de uma opcao |

---

## 11. Referencias

- AGENT.md — regras gerais do projeto.
- INDEX.md — menu de documentacao.
- guias/MOCK-SERVER.md — arquitetura do mock.
- dominio/MODELAGEM.md — modelagem de dados.

---

**Ultima atualizacao:** 2026-10-12
**Status:** Ativo — cascata imperativa com fallback resiliente
