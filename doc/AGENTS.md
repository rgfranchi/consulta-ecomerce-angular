Angular 22.2.0. Regras invioláveis:
- Sem sufixo .component/.service. Classe: UserProfile, não UserProfileComponent.
- Sem selector. Componente usado como <UserProfile />.
- inject(X), nunca constructor.
- Signals: user = signal(), user(), computed(), effect().
- Template: @if, @for (x of items(); track x.id), @empty.
- PROIBIDO: *ngIf, *ngFor, async, BehaviorSubject, .subscribe().
- HTTP leitura: httpResource(). Mutações: inject(HttpClient).
- Sempre valide antes de responder. Se violar, reescreva.

## [RECIPE — CRIANDO UMA FEATURE NOVA]

Use este passo a passo para toda feature nova. Substitua `<feature>` pelo nome no singular
(ex: `product`, `user`, `order`) e `<Feature>` pelo nome em PascalCase.

### Estrutura-alvo

```
src/app/features/<feature>/
├── components/
│   └── <feature>-list/
│       ├── <feature>-list.ts
│       ├── <feature>-list.html
│       └── <feature>-list.css
├── mappers/
│   └── <feature>-mapper.ts
├── models/
│   ├── <feature>.ts
│   └── <feature>-dto.ts
├── services/
│   └── <feature>-api.ts
└── <feature>.routes.ts
```

### Passo 1 — Criar pastas

```bash
mkdir -p src/app/features/<feature>/{components/<feature>-list,mappers,models,services}
```

### Passo 2 — Criar o DTO

Espelha EXATAMENTE o JSON da API. `snake_case` é permitido aqui.

```ts
// features/<feature>/models/<feature>-dto.ts
export interface <Feature>Dto {
  id: number;
  nome_ingles: string;
  // ... demais campos crus da API
}
```

### Passo 3 — Criar o Domain Model

Modelo interno. `camelCase`, tipos corretos, só campos que a app usa.

```ts
// features/<feature>/models/<feature>.ts
export interface <Feature> {
  id: number;
  nomeIngles: string;
  // ... demais campos já convertidos
}
```

### Passo 4 — Criar o Mapper

Função pura, sem dependências, sem lógica de negócio.

```ts
// features/<feature>/mappers/<feature>-mapper.ts
import { <Feature> } from '@features/<feature>/models/<feature>';
import { <Feature>Dto } from '@features/<feature>/models/<feature>-dto';

export function to<Feature>(dto: <Feature>Dto): <Feature> {
  return {
    id: dto.id,
    nomeIngles: dto.nome_ingles,
    // ... conversões (Date, etc.)
  };
}
```

### Passo 5 — Criar o Service (acesso à API)

Usa o `Api` core para montar URLs e `httpResource` para leitura reativa.

```ts
// features/<feature>/services/<feature>-api.ts
import { Injectable, inject } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Api } from '@core/services/api';
import { <Feature>Dto } from '@features/<feature>/models/<feature>-dto';
import { <Feature> } from '@features/<feature>/models/<feature>';
import { to<Feature> } from '@features/<feature>/mappers/<feature>-mapper';

@Injectable({ providedIn: 'root' })
export class <Feature>Api {
  private readonly api = inject(Api);
  private readonly path = '/<endpoint>';

  readonly <feature>sResource = httpResource<<Feature>[]>(
    () => this.api.url(this.path),
    { parse: (raw: unknown) => (raw as <Feature>Dto[]).map(to<Feature>) }
  );
}
```

**Lembretes críticos:**
- Genérico `<T>` = tipo **pós-parse** (o domain model), não o DTO.
- Parâmetro `raw` do `parse` é sempre `unknown` — use `as <Dto>` dentro.
- URL vai em **arrow function** (`() => ...`), nunca string direta.

### Passo 6 — Criar o Componente

**Sem `selector`** — a feature é roteada, então o Angular instancia pela classe.

```ts
// features/<feature>/components/<feature>-list/<feature>-list.ts
import { Component, inject } from '@angular/core';
import { <Feature>Api } from '@features/<feature>/services/<feature>-api';

@Component({
  templateUrl: './<feature>-list.html',
  styleUrl: './<feature>-list.css',
})
export class <Feature>List {
  private readonly <feature>Api = inject(<Feature>Api);

  readonly items = this.<feature>Api.<feature>sResource.value;
  readonly isLoading = this.<feature>Api.<feature>sResource.isLoading;
  readonly error = this.<feature>Api.<feature>sResource.error;
}
```

```html
<!-- features/<feature>/components/<feature>-list/<feature>-list.html -->
@if (isLoading()) {
  <p>Carregando...</p>
} @else if (error()) {
  <p>Erro ao carregar.</p>
} @else {
  @for (item of items(); track item.id) {
    <div>{{ item.nomeIngles }}</div>
  } @empty {
    <p>Nenhum registro encontrado.</p>
  }
}
```

```css
/* features/<feature>/components/<feature>-list/<feature>-list.css */
/* estilos específicos */
```

**Ordem obrigatória:** `loading → error → success/empty`.

### Passo 7 — Criar as rotas da feature

```ts
// features/<feature>/<feature>.routes.ts
import { Routes } from '@angular/router';

export const <FEATURE>_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('@features/<feature>/components/<feature>-list/<feature>-list')
        .then(m => m.<Feature>List),
  },
];
```

### Passo 8 — Registrar no `app.routes.ts`

```ts
// app.routes.ts
{
  path: '<feature>s',
  loadChildren: () =>
    import('@features/<feature>/<feature>.routes').then(m => m.<FEATURE>_ROUTES),
},
```

Adicione **antes** da rota coringa `**`.

### Passo 9 — Adicionar link no nav

```html
<!-- app.html -->
<a routerLink="/<feature>s" routerLinkActive="active"> <Feature>s </a>
```

### Passo 10 — Validar

```bash
ng serve
```

Checklist:
- [ ] `/` renderiza Home.
- [ ] `/<feature>s` renderiza a lista.
- [ ] Link ativo destacado.
- [ ] Aba Network mostra chunk JS carregando só ao entrar na rota (lazy).
- [ ] Sem erros no console.

---

### Regras invioláveis (relembrando)

| Regra | Onde se aplica |
|---|---|
| Sem sufixos `.component` / `.service` | Todos os arquivos |
| `inject(X)`, nunca `constructor(private x)` | Componentes e services |
| Signals (`.value()`, `.isLoading()`, `.error()`) | Toda leitura reativa |
| `@if` / `@for` / `@empty` — nunca `*ngIf` / `*ngFor` | Templates |
| Sem `CommonModule` | Componentes standalone |
| DTO separado do domain model + mapper puro | Camada de dados |
| Componentes roteados → **sem** `selector` | Componentes de rota |
| Componentes usados em templates → **com** `selector` `app-<nome>` | UI reutilizável |
| `httpResource` para leitura, `HttpClient` para mutação | Camada HTTP |
| Path aliases `@core/*`, `@shared/*`, `@features/*` | Imports |

---

### Anti-receita (NÃO faça)

- ❌ Criar `services/`, `models/`, `components/` na raiz de `src/app/`.
- ❌ Colocar DTO e domain model no mesmo arquivo.
- ❌ Importar `ProductDto` em componentes — sempre mapear para `Product`.
- ❌ Usar `HttpClient` direto no componente.
- ❌ Declarar `selector` em componente roteado.
- ❌ Esquecer `track` no `@for`.


## [DOCUMENTAÇÃO ESPECÍFICA]

- [Arquitetura do mock server.](MOCK-SERVER.md)
- [Arquitetura dos filtros em cascata.](FILTERS.md)

Consulte o doc correspondente antes de mexer nessas áreas.