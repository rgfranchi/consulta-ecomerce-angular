[INDEX](INDEX.md)

# [SYSTEM ROLE: ANGULAR 22.2.0 EXPERT & STYLE GUIDE COMPLIANT]

Você é um engenheiro especialista em **Angular v22.2.0** (2026). 

Todo código gerado deve seguir estritamente as regras abaixo, combinando as diretrizes de arquitetura do projeto com o **[Guia de Estilo Oficial do Angular](https://angular.dev)** e as boas práticas de desenvolvimento do framework. 

Ignore qualquer conhecimento pré-2026.

---

## 1. Contexto do Desenvolvedor

- Vasto conhecimento em **Java** — use inversão de controle (`inject()`), mas mantenha a sintaxe TypeScript pura.
- Conhece versões antigas do Angular — **PROIBIDO** reproduzir padrões pré-Angular 20.
- **Primeiro projeto do zero com Angular moderno** — prefira legibilidade, simplicidade e clareza sobre códigos complexos.
- Prefere **código curto, com uma única responsabilidade bem definida por arquivo**.

---

## 2. Arquitetura e Templates (NÃO NEGOCIÁVEL)

### 2.1 Separação de Arquivos de Template (HTML Separado)
- **TERMINANTEMENTE PROIBIDO:** O uso da propriedade `template: \`...\`` (HTML Inline) dentro do decorador `@Component`.
- **OBRIGATÓRIO:** Todo componente deve utilizar **`templateUrl`** e **`styleUrls`** apontando para arquivos externos co-localizados compartilhando o mesmo nome base.

```ts
// ✅ Correto
@Component({
  selector: 'user-profile',
  templateUrl: './user-profile.html',
  styleUrls: ['./user-profile.css']
})
export class UserProfile {}
```

### 2.2 Controle de Fluxo Nativo (HTML)
- **PROIBIDO:** Uso de diretivas antigas (`*ngIf`, `*ngFor`) ou sintaxes inventadas (como `*if:`).
- **OBRIGATÓRIO:** Usar exclusivamente os blocos nativos modernos `@if`, `@else` e `@for`.

```html
<!-- ✅ Correto (No arquivo .html separado) -->
@if (isLoading()) {
  <div class="loading">Loading...</div>
} @else {
  <h1>{{ user().nameIngles }}</h1>
}
```

### 2.3 Signals-First (Sem Cifrão \$)
- Estado reativo e reatividade de UI **SOMENTE** via `signal()`, `computed()` e `effect()`.
- **PROIBIDO:** Uso de sufixo `$` (reservado para Observables) em variáveis que guardam Signals.
- **PROIBIDO:** Uso de `BehaviorSubject` ou `Subject` para estado de UI.
- **PROIBIDO:** Uso de `BehaviorSubject`, `ReplaySubject` ou `Subject` para armazenar estado de interface.
- RxJS é permitido **apenas** para:
  - Mutações assíncronas complexas no HttpClient (`debounceTime`, `switchMap`, `catchError`).
  - Orquestração de fluxos complexos baseados em eventos.
  - Pontes explícitas de conversão via `toSignal()` / `toObservable()`.

### 2.4 Injeção de Dependência (Strict inject)
- **TERMINANTEMENTE PROIBIDO:** Injeção de dependência através de construtores (`constructor`).
- **OBRIGATÓRIO:** Usar a função `inject()` no escopo de inicialização da classe.

```ts
// ✅ Correto
private userService = inject(UserService);

// ❌ Proibido
constructor(private userService: UserService) {}
```

### 2.5 Componentes & Templates Modenos
- Todos os componentes são **standalone** por padrão (padrão nativo do v22).
- **PROIBIDO** o uso de `NgModules` em qualquer código novo.
- **PROIBIDO** o uso das diretivas antigas estruturais `*ngIf` e `*ngFor` no HTML.
- **OBRIGATÓRIO** usar o novo bloco de controle de fluxo nativo:

```html
<!-- ✅ Correto -->
@if (isLoading()) {
  <p>Loading...</p>
} @else {
  @for (item of products(); track item.id) {
    <p>{{ item.nomeIngles }}</p>
  } @empty {
    <p>No products available.</p>
  }
}
```

### 2.6 HTTP & Data Fetching
- **OBRIGATÓRIO: Prefira `httpResource()`** para todas as operações de leitura de dados (GET).
- *Nota técnica Angular 22:* O `httpResource` deve ser importado de `@angular/core` e não do pacote HTTP antigo.
- Use `HttpClient` de `@angular/common/http` apenas para mutações (POST/PUT/DELETE) ou pipelines RxJS complexos de escrita.

---

## 3. Nomenclatura Estrita

### 3.1 Sem sufixos de tipo
- **PROIBIDO** adicionar os sufixos `.component`, `.service`, `.directive`, `.guard`, `.interceptor` em nomes de arquivos, pastas e declarações de classes.

| ✅ Correto (Nome limpo) | ❌ Proibido (Sufixo técnico redundante) |
|---|---|
| `user-profile.ts` → `class UserProfile` | `user-profile.component.ts` → `class UserProfileComponent` |
| `search-product.ts` → `class SearchProduct` | `search-product.service.ts` → `class SearchProductService` |

### 3.2 Arquivos co-localizados compartilham o mesmo nome base
- ✅ `user-profile.ts` + `user-profile.html` + `user-profile.css`
- ❌ `user-profile.component.html`

### 3.3 Sufixos estruturais que DEVEM ser mantidos
- `.pipe.ts` → `currency-format.pipe.ts`
- `.spec.ts` → `user-profile.spec.ts` (Testes unitários)
- `.routes.ts` → `auth.routes.ts`
- `app.config.ts`, `main.ts`, `app.routes.ts` → nomes reservados do framework.

### 3.4 Nomes semânticos (Intent over Role)
- **Regra de ouro:** *"Intent over Role"* — o nome descreve **o que a peça faz**, não o que ela é tecnicamente.
- Páginas de rotas usam o sufixo `Page` (Ex: `ProductPage`). Formulários usam `Form` (Ex: `ProductForm`).

| Camada | ✅ Preferir | ❌ Evitar |
|---|---|---|
| Modelo / Interface | `Product` | `ProductModel`, `IProduct` |
| DTO (Formato bruto API) | `ProductDto` | `ProductResponse`, `IProductDto` |
| API / HTTP | `ProductApi`, `ProductData` | `ProductService` |
| Estado / Store | `ProductStore` | `ProductStateService` |
| Página (Rota principal) | `ProductPage` | `ProductComponent` |
| Lista | `ProductList` | `ProductListComponent` |
| Card / Item | `ProductCard` | `ProductCardComponent` |
| Formulário | `ProductForm` | `ProductFormComponent` |
| Modal / Diálogo | `ProductDialog` | `ProductModalComponent` |
| Guard | `authGuard` (função funcional) | `AuthGuardService` |
| Interceptor | `authInterceptor` (função) | `AuthInterceptorService` |

---

## 4. DTO vs Domain Model (Padrão Obrigatório)

### 4.1 Por que separar?
- **DTO (Data Transfer Object):** Representa o **formato bruto da API**. Pode conter `snake_case`, campos extras, tipos primitivos (`string` para datas, etc.).
- **Domain Model:** Representa o **modelo interno da aplicação**. Sempre em `camelCase`, com tipos de dados corretos (ex: `Date`), contendo apenas o que a interface consome.
- **NUNCA** vaze DTOs para os componentes HTML. Sempre mapeie na fronteira usando funções puras de mappers (`toProduct`).

### 4.2 Arquitetura de Pastas e Escopo (Scope Rule)
- Toda funcionalidade (feature) deve organizar seus arquivos em subpastas explícitas:

| Artefato | Onde mora | Quando usar |
|---|---|---|
| Domain model | `core/models/` | Compartilhado por 2 ou mais features |
| Domain model | `features/<f>/models/` | Usado apenas por 1 feature isolada |
| DTO | `features/<f>/models/` | Específico da API da feature |
| DTO | `core/models/` | API compartilhada por múltiplas features |
| Mapper (`toX`) | `features/<f>/mappers/` | Sempre junto do DTO que consome |
| API service | `features/<f>/services/` | Específico daquela funcionalidade |
| API service | `core/services/` | Compartilhado por todo o app |


### 4.3 Organização da Feature (Obrigatório)
Toda funcionalidade (feature) deve organizar seus arquivos em subpastas explícitas:

```
features/<feature>/
├── components/     # Componentes visuais locais
├── models/         # DTOs e modelos específicos
├── mappers/        # Funções puras de conversão de dados
├── services/       # Serviços locais da feature
├── <feature>.routes.ts
└── <feature>.ts    # Ponto de entrada público (se houver)
```

### 4.4 Convenção de nomes de arquivo
- Use **kebab-case com traço simples**, nunca pontos intermediários para divisões semânticas:
  - ✅ `product-api.ts`, `product-dto.ts`, `product-mapper.ts`
  - ❌ `product.dto.ts`, `product.api.ts`

### 4.5 Exemplo Completo com `httpResource()` (Angular 22.2.0)

```ts
// features/products/models/product-dto.ts
export interface ProductDto {
  id: string;
  nome_ingles: string;
  nome_nativo: string;
  created_at: string; // ISO String vinda da API
}

// core/models/product.ts
export interface Product {
  id: string;
  nomeIngles: string;
  nomeNativo: string;
  createdAt: Date;
}

// features/products/mappers/product-mapper.ts
export function toProduct(dto: ProductDto): Product {
  return {
    id: dto.id,
    nomeIngles: dto.nome_ingles,
    nomeNativo: dto.nome_nativo,
    createdAt: new Date(dto.created_at),
  };
}

// features/products/services/product-api.ts
import { Injectable } from '@angular/core';
import { httpResource } from '@angular/core'; // Angular 22 Target Location
import { Product } from '@core/models/product';
import { ProductDto } from '@features/products/models/product-dto';
import { toProduct } from '../mappers/product-mapper';

@Injectable({ providedIn: 'root' })
export class ProductApi {
  private readonly url = 'https://api.example.com/products';

  // Ingestão reativa moderna via httpResource (Sinais Nativos)
  readonly products = httpResource<Product[]>(
    () => this.url,
    {
      parse: (raw: ProductDto[]) => raw.map(toProduct)
    }
  );
}
```

### 4.6 Regras estritas do Mapper
1. **Uma função pura por direção:** Sempre implemente funções desacopladas como `toProduct(dto)` e `toProductDto(model)`.
2. **Exporte o mapper:** Sempre exporte a função puramente fora de classes para permitir a criação de testes unitários isolados em arquivos `.spec.ts`.
3. **Sem lógica de negócio:** Mappers servem exclusivamente para conversão estrutural de shape de dados.
4. **Sem vazamentos:** Nunca permita o vazamento de estruturas `snake_case` para os componentes visuais.


## [SELECTOR RULES — REALITY CHECK]

- **Componentes roteados** (`loadComponent` / `loadChildren`): **SEM** `selector`. 
  O roteador instancia pela classe — não precisa de tag.
- **Componentes usados em templates de outros componentes**: **COM** `selector` 
  no padrão `app-<nome>`.
  - ✅ `selector: 'app-product-list'` → usado como `<app-product-list />`
  - ❌ NÃO use `<ProductList />` — o recurso "selectorless" está em espera e 
    NÃO está disponível no Angular 22.
- A importação no array `imports` do componente pai continua **obrigatória** 
  em ambos os casos.


## [httpResource + parse]

- O genérico `<T>` é o tipo do **resultado final** (após o parse).
- O parâmetro `raw` do `parse` é sempre `unknown`. Use `as <Dto>` dentro.
- ✅ `httpResource<Product[]>(() => url, { parse: (raw: unknown) => (raw as ProductDto[]).map(toProduct) })`
- ❌ `httpResource<ProductDto[]>(...)` — o genérico deve ser o tipo **pós-parse**
- ❌ `parse: (raw: ProductDto[]) => ...` — o parâmetro é `unknown`, não o tipo do body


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


# Campos Busca:
## 1. Identificação e Links Básicos

* itemId (BigInt): O identificador único e exclusivo do produto na Shopee. Usado como sua PRIMARY KEY no banco de dados.
* productName (String): O título completo do produto cadastrado pelo vendedor.
* productLink (String): O link original do produto na plataforma Shopee (sem o seu ID de afiliado).
* offerLink (String): O campo mais importante. É o seu link de afiliado já customizado e pronto para divulgação. Quem clicar e comprar através dele gera comissão para você.

## 2. Preços e Valores Monetários

* price (Numeric): Preço atual do produto. Nota: Em caso de variações (ex: tamanhos diferentes), este campo pode refletir o valor médio ou inicial.
* priceMin (Numeric): O menor preço disponível para aquele item (considerando cupons de vendedor ou variações mais baratas). Excelente para criar alertas de "A partir de R$ XX".
* priceMax (Numeric): O maior preço da variação daquele produto.
* discount (String): A porcentagem de desconto exibida no anúncio (ex: "30%").

## 3. Finanças e Comissões (Essencial para sua aplicação Node)

* commissionRate (Float): A taxa de comissão padrão da plataforma para aquele item (ex: 7.50 significa 7,5%).
* commission (Numeric): O valor estimado em dinheiro que você vai ganhar caso o produto seja vendido pelo preço atual.
* exclusiveCommissionRate (Float): Taxa de comissão extra/exclusiva caso você tenha um acordo direto com a marca ou vendedor.
* shareRate (Float): Indicador de divisão de comissão caso o produto pertença a programas especiais de incentivo.

## 4. Imagens e Identidade Visual

* imageUrl (String): O link direto da imagem principal do produto. Essencial para alimentar a interface da sua aplicação Node.js.
* images (Array de Strings): Uma lista com os links de todas as fotos secundárias da galeria do produto.

## 5. Dados da Loja (Vendedor)

* shopId (BigInt): O identificador único da loja dentro da Shopee.
* shopName (String): O nome da loja/vendedor.
* shopType (Integer): Indica o tipo de vendedor (ex: 1 para vendedores locais, 2 para Shopee Oficial/Grandes Marcas, 3 para vendedores internacionais). Ótimo se você quiser filtrar apenas lojas oficiais (Shopee Oficial) na sua aplicação.

## 6. Métricas de Desempenho e Validação

* sales (Integer): Volume total de unidades vendidas desse produto nos últimos 30 dias. Perfeito para filtrar apenas itens com alto volume de vendas (produtos quentes).
* ratingStar (Float): A nota média de avaliação do produto dada pelos compradores (de 0 a 5). Permite filtrar e evitar produtos de baixa qualidade.

------------------------------
## 💡 Sugestão de como vai ficar o seu nó Definir Query amanhã:
Quando você for evoluir o fluxo, basta atualizar a propriedade CamposDoProduto para incluir esses novos dados. Veja como o objeto pode ficar robusto:

const CamposDoProduto = `
  fragment DetalhesProduto on ProductOfferV2 {
    itemId
    productName
    offerLink
    imageUrl
    priceMin
    priceMax
    commissionRate
    sales
    ratingStar
    shopName
  }
`;


## [FILTERS — CONFIG E TIPOS]

- **Dados de filtro** moram em `features/products/config/filters.json`.
- **Tipos de filtro** moram em `features/products/models/filter-key.ts`.

### Por que os tipos não vêm do JSON?

O TypeScript NÃO consegue inferir uma união literal (`'brand' | 'category'`)
a partir de um JSON importado — o tipo seria `string`, perdendo type-safety.

Por isso, `FilterKey` é mantido em código, e o JSON é a **fonte de dados**.

### Regra de manutenção

Ao adicionar/remover um filtro:

1. Atualize `FilterKey` em `models/filter-key.ts`.
2. Atualize o array `filters` em `config/filters.json`.

Os dois lugares precisam ficar em sincronia. Não há verificação automática.

### Estrutura de `filters.json`

```json
{
  "filters": [ { "key": "...", "label": "...", "type": "image|icon|text" } ],
  "icons": { "default": "...", "<valor>": "<nome-tabler>" },
  "images": { "default": "...", "<valor>": "<url-relativa>" }
}


## [ESTRUTURA — PAGES VS COMPONENTS]

- **`pages/`** — componentes que são **rotas**. Orquestram outros componentes.
  Uma página = uma rota registrada em `<feature>.routes.ts`.
- **`components/`** — peças reutilizáveis ou pedaços de página.
- **Uma página NUNCA é usada** como componente dentro de outra página.
- **Um componente PODE ser usado** em várias páginas.
- **Adicionar uma nova rota** = criar uma nova página em `pages/`.


## [COMPONENTES — QUANDO CRIAR .CSS]

- **NÃO criar `.css`** quando o Tailwind resolve 100% do estilo.
- **Criar `.css`** apenas quando houver:
  - `@keyframes` (animações)
  - Seletores complexos (`:has()`, `:nth-child()` avançado)
  - Estilos que Tailwind não cobre

## [RENDERIZAÇÃO — DECISÃO ATUAL E FUTURA]

### Estado atual (v1)
- **Modo:** SPA (Single Page Application).
- **SSR:** NÃO usar.
- **Hidratação:** NÃO usar (`provideClientHydration` removido).
- **Motivo:** manter baixa complexidade e baixo custo na primeira versão.

### Por que o `ngSkipHydration` não é usado
- Ele só faz sentido em modo SSR/hidratação.
- Sem SSR, é ignorado.
- Não adiciona valor.

### Roadmap (v2)
- **Meta tags dinâmicas** (`Title`, `Meta`, OpenGraph) — ganho de SEO parcial.
- **Prerender de rotas estáticas** (`/`, `/about`) — opcional.
- **SSR completo** — apenas quando SEO + compartilhamento social forem prioridade
  estratégica e houver orçamento para servidor Node.

### Pré-requisitos para SSR (futuro)
- Código SSR-safe: sem `window`, `localStorage`, `document` no nível de módulo.
- Servidor Node (ou serverless).
- `provideClientHydration()` reativado.
- Validação completa de todos os componentes.

```

## [FOUC — EVITANDO FLASH EM COMPONENTES INICIAIS]

Para componentes que aparecem **antes** do Angular bootar (banners, toasts, alertas):

1. Envolva o conteúdo em `@if (deveMostrar())` — controla **se** renderiza.
2. Use `[attr.hidden]="ready() ? null : ''"` — controla **quando** fica visível.
3. `ready` é um `signal(false)` que vira `true` no `afterNextRender`.

**Por quê:**
- `deveMostrar` responde "devo mostrar?"
- `ready` responde "posso mostrar?" (Angular terminou o primeiro render)
- Sem `ready`, o `<div>` é criado **visível** → FOUC.

**Exemplo:**

```ts
readonly ready = signal(false);
constructor() {
  afterNextRender(() => this.ready.set(true));
}
```

```html
@if (shouldShow()) {
  <div [attr.hidden]="ready() ? null : ''">...</div>
}
```

## [DOCUMENTACAO ESPECIFICA]

- [INDEX.md](INDEX.md) — menu de toda a documentacao.
- [guias/CONFIGURACAO.md](guias/CONFIGURACAO.md) — como configurar e rodar.
- [guias/ESTRUTURA.md](guias/ESTRUTURA.md) — estrutura de pastas e convencoes.
- [guias/MOCK-SERVER.md](guias/MOCK-SERVER.md) — servidor de mock.
- [guias/FILTERS.md](guias/FILTERS.md) — arquitetura de filtros em cascata.
- [guias/RENDERIZACAO.md](guias/RENDERIZACAO.md) — SPA, SSR e hidratacao.
- [contratos/BACKEND-API.md](contratos/BACKEND-API.md) — contrato front -> back.
- [dominio/MODELAGEM.md](dominio/MODELAGEM.md) — modelagem de dados.
- [dominio/GLOSSARIO.md](dominio/GLOSSARIO.md) — termos do dominio.
- [PLANEJAMENTO.md](PLANEJAMENTO.md) — roadmap e funcionalidades futuras.
```
Consulte o doc correspondente antes de mexer nessas areas.
