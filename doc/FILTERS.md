# FILTERS.md — Arquitetura de Filtros em Cascata

> Documento de referência da arquitetura de filtros em cascata do projeto.
> Descreve o fluxo entre as classes, o papel de cada uma e como estender.

---

## 1. Visão geral

Os filtros são **cascata reativa**: cada nível só aparece quando o nível anterior
tem uma seleção válida. As requisições são reativas — quando uma seleção muda,
as requisições afetadas são refeitas automaticamente.

**Níveis atuais (ordem da cascata):**

```
brand → category → phase → granularity → weight
```

---

## 2. Fluxo entre as classes

```
┌─────────────────────────────────────────────────────────────────────┐
│                        FILTER-CONFIG.TS                             │
│  Fonte única de verdade. Um array com { key, label } de cada nível. │
│  Adicionar/remover/reordenar um nível = editar SÓ este arquivo.     │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              │ lido por
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         FILTER-STATE.TS                             │
│  Guarda a seleção atual de cada nível como signal.                  │
│                                                                     │
│  - signals: Map<FilterKey, Signal<string | null>>                   │
│  - queryUntil: Map<FilterKey, Signal<string>>                       │
│      Query string com apenas os níveis ANTERIORES.                  │
│  - queryString: Signal<string>                                      │
│      Query string completa.                                         │
│  - select(key, value): atualiza e limpa níveis posteriores.         │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              │ observado por
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          FILTER-API.TS                              │
│  Cria httpResource para um nível, lendo a query string via closure. │
│                                                                     │
│  levelResource(key, queryProvider) → ResourceRef<FilterOption[]>    │
│  Se queryProvider devolve `undefined`, o resource fica idle         │
│  (nenhuma requisição é disparada).                                  │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              │ usado por
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        FILTER-PANEL.TS                              │
│  Componente que renderiza os selects em cascata.                    │
│                                                                     │
│  Para cada nível de FILTER_CONFIG:                                  │
│  - visibility: computed que decide se o nível aparece               │
│  - resources: httpResource do FilterApi                             │
│  - options: computed com as opções do resource                      │
│  - selection: signal da seleção atual                               │
│                                                                     │
│  Tudo em Map<FilterKey, ...>. Nenhum nome de nível é hardcoded.     │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              │ renderizado por
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        FILTER-PANEL.HTML                            │
│  @for (config of FILTER_CONFIG) {                                   │
│    @if (visibility.get(config.key)()) { <select ... /> }            │
│  }                                                                  │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 3. Fluxo de uma seleção

Exemplo: usuário escolhe `Premier` em Marca.

```
1. onSelect('brand', 'premier')
        │
        ▼
2. filterState.select('brand', 'premier')
   - writableSignals.brand.set('premier')
   - limpa category, phase, granularity, weight
        │
        ▼
3. computed recalculam APENAS os que dependem de brand:
   - queryUntil.category() → "brand=premier"
   - queryUntil.phase()    → "brand=premier"
   - queryUntil.granularity() → "brand=premier"
   - queryUntil.weight()   → "brand=premier"
   - queryString()         → "brand=premier"
        │
        ▼
4. httpResource refazem requisição APENAS dos que mudaram:
   - category?brand=premier
   - (phase, granularity, weight estão em idle — visibility = false)
        │
        ▼
5. productOfferApi refaz:
   - products?brand=premier
        │
        ▼
6. options.category() agora tem dados
        │
        ▼
7. template re-renderiza: <select> de Categoria aparece
```

---

## 4. Por que `Map` em vez de `Record` com propriedades fixas

**Antes (anti-pattern):**

```ts
readonly signals = {
  brand: signal<string | null>(null),
  category: signal<string | null>(null),
  // ...5 signals hardcoded
};

readonly queryUntil = {
  brand: computed(() => ''),
  category: computed(() => `brand=${this.signals.brand()}`),
  // ...5 computed hardcoded
};
```

**Problemas:**

- Adicionar um nível → tocar em 4+ arquivos.
- Cada `computed` listado manualmente.
- Erro humano ao esquecer de adicionar em algum lugar.

**Depois (atual):**

```ts
readonly signals = new Map<FilterKey, Signal<string | null>>();
readonly queryUntil = new Map<FilterKey, Signal<string>>();
```

**Vantagens:**

- Adicionar um nível → 1 linha em `filter-config.ts`.
- Iteração natural sobre `FILTER_CONFIG`.
- Nenhum hardcode de `'brand'`, `'category'`, etc.

---

## 5. Regras críticas (aprendidas com bugs reais)

### 5.1 `computed` NUNCA dentro de método

```ts
// ❌ Errado
selectSignal(key) {
  return computed(() => this.selections()[key]);   // novo computed a cada chamada
}

// ✅ Correto
readonly signals = new Map<FilterKey, Signal<string | null>>();
// criado uma vez no construtor
```

**Sintoma da violação:** requisições HTTP duplicadas, `computed` reevaluando sem parar.

### 5.2 Signals separados, NÃO um `signal<Record>`

```ts
// ❌ Errado
readonly selections = signal<Record<FilterKey, string | null>>({ ... });

// ✅ Correto
private readonly writableSignals = new Map<FilterKey, WritableSignal<string | null>>();
```

**Motivo:** um `computed` que lê um `signal<Record>` depende do **Record inteiro**.
Mudar `brand` faz o `computed` do `phase` recalcular, mesmo que `phase` não leia
`brand` diretamente. Isso causa requisições duplicadas.

**Sintoma da violação:** todos os `httpResource` refazem requisição quando qualquer
nível muda.

### 5.3 URL `undefined` desliga o resource

```ts
this.filterApi.levelResource(key, () => {
  const visible = this.visibility.get(key)!();
  if (!visible) return undefined;   // ← idle: nenhuma requisição
  return this.filterState.queryUntil.get(key)!();
});
```

**Motivo:** `httpResource(() => undefined)` fica idle. Sem isso, os níveis
"escondidos" disparariam requisições mesmo sem estar visíveis.

### 5.4 `queryUntil` só considera níveis anteriores

```ts
readonly queryUntil: Map<FilterKey, Signal<string>>;
// queryUntil.get('phase')() = "brand=premier&category=racao-seca"
```

**Motivo:** cada resource só deve reagir às seleções dos níveis **anteriores**.
Se um `httpResource` de `phase` reagisse a `granularity`, ele refaria a
requisição quando o usuário escolhesse granularidade — o que não faz sentido.

---

## 6. Como adicionar um novo nível

**Cenário:** adicionar filtro "Sabor" (`flavor`).

### Passo 1 — Editar `filter-config.ts`

```ts
export const FILTER_CONFIG = [
  { key: 'brand',       label: 'Marca' },
  { key: 'category',    label: 'Categoria' },
  { key: 'phase',       label: 'Fase' },
  { key: 'granularity', label: 'Granularidade' },
  { key: 'weight',      label: 'Peso' },
  { key: 'flavor',      label: 'Sabor' },   // ← nova linha
] as const;
```

### Passo 2 — Pronto.

- `FilterKey` inclui `'flavor'` automaticamente.
- `FILTER_KEYS` inclui `'flavor'`.
- `FilterState` cria signal, `queryUntil` e adiciona ao `queryString`.
- `FilterPanel` renderiza o `<select>` em cascata.
- Nenhum outro arquivo precisa mudar.

### Passo 3 — (Opcional) Mock server

Se o mock server precisa responder ao novo nível, adicionar em `server.js`:

```js
if (level === 'flavor') {
  return withAllOption([
    { id: 'frango', label: 'Frango' },
    { id: 'carne',  label: 'Carne' },
    { id: 'peixe',  label: 'Peixe' },
  ]);
}
```

---

## 7. Como reordenar níveis

Mover a linha em `FILTER_CONFIG`. Pronto.

**Atenção:** o mock server tem a cascata hardcoded. Reordenar no front pode fazer
o mock responder com dados "errados" (ele continua esperando os parâmetros na
ordem antiga). Isso é uma limitação do mock, não do front.

---

## 8. Como remover um nível

Apagar a linha em `FILTER_CONFIG`. Pronto.

---

## 9. Limitações conhecidas

| Limitação | Impacto | Mitigação |
|---|---|---|
| Mock server cascata hardcoded | Reordenar/adicionar no front não reflete no mock | Atualizar `server.js` se necessário |
| `products` reativo a cada seleção | Múltiplas requisições em sequência rápida | Debounce futuro (TODO) |
| Sem "carregar mais" / paginação | Listas grandes trazem tudo | Paginação futura (TODO) |

---

## 10. Arquivos envolvidos

| Arquivo | Papel |
|---|---|
| `models/filter-config.ts` | Fonte única de verdade dos níveis |
| `models/filter-option.ts` | Shape de uma opção |
| `models/filter-level.ts` | Shape de um nível completo |
| `services/filter-state.ts` | Signals + queries (reativo) |
| `services/filter-api.ts` | httpResource por nível |
| `components/filter-panel/filter-panel.ts` | Componente do painel |
| `components/filter-panel/filter-panel.html` | Template dos selects |

---

## 11. Referências

- `AGENT.md` — regras gerais do projeto.
- `MOCK-SERVER.md` — arquitetura do mock.
- `DESIGN.md` — design system.

---

**Última atualização:** 2026-10-05
**Status:** Ativo — estabilizado
**Próximos passos:** componente `filter-level` para layout próprio por nível.