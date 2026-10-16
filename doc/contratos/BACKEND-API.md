[INDEX](../INDEX.md)

# BACKEND-API.md — Contrato Front ↔ Back

> Documento de referência para implementação do backend real.
> Descreve **o contrato esperado pelo front** — os endpoints, formatos,
> regras de negócio e exemplos. O backend deve implementar exatamente isso.

---

## 1. Visão geral

- **Base URL:** `/api/v0`
- **Formato:** JSON (`application/json`)
- **Métodos usados pelo front:** apenas `GET` (por enquanto)
- **Autenticação:** nenhuma (por enquanto)

---

## 2. Convenções

### 2.1 Nomenclatura

- **JSON:** `snake_case` (`price_per_unit`, `seller_name`)
- **TypeScript (front):** `camelCase` (`pricePerUnit`, `sellerName`)

O front faz a conversão na fronteira (mapper).

### 2.2 Tipos

| Tipo | Como vem no JSON | Como o front trata |
|---|---|---|
| Números (`NUMERIC` no PG) | `string` (`"98.90"`) | `Number(...)` no mapper |
| Datas (timestamps) | ISO 8601 (`"2026-10-01T01:01:10.962Z"`) | `new Date(...)` |
| Nulos | `null` | `null` |

**Motivo:** PostgreSQL serializa `NUMERIC` como string para preservar precisão.

### 2.3 Envelope de resposta

Recursos com **paginação** são **envelopados**:

```json
{
  "items": [ ... ],
  "page": 0,
  "size": 12,
  "total": 45
}
```

| Campo | Descrição |
|---|---|
| `items` | Array de itens da página atual |
| `page` | Índice da página (0-indexed) |
| `size` | Quantidade de itens por página |
| `total` | Total de itens **após filtro**, antes de paginar |

Recursos **sem paginação** retornam **array puro**:

```json
[ { ... }, { ... } ]
```

**Convenção aplicada no mock (deve ser replicada no back):**
- Endpoints que terminam em `_page` → **envelope**.
- Demais endpoints → **array puro**.

### 2.4 Parâmetros reservados

| Parâmetro | Significado | Onde se aplica |
|---|---|---|
| `field` | Retorna apenas valores distintos de um campo | `/filter_product` |
| `page` | Página (0-indexed) | Recursos paginados |
| `size` | Itens por página | Recursos paginados |

### 2.5 Filtros por igualdade

Qualquer outro query param é tratado como **filtro por igualdade**:

```
GET /products_page?brand=premier&category=racao-seca
```

- Cada par `chave=valor` filtra os registros onde `chave === valor`.
- Se a chave não existir em nenhum registro → **ignorar** o filtro (log warn).

---

## 3. Endpoints

### 3.1 `GET /api/v0/filter_product`

**Descrição:** retorna as opções disponíveis de um nível de filtro, considerando os filtros já aplicados.

**Query params:**

| Param | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| `field` | string | ✅ | Nível a extrair (`brand`, `category`, `phase`, `granularity`, `weight`) |
| `brand` | string | ⛔ | Filtro aplicado |
| `category` | string | ⛔ | Filtro aplicado |
| `phase` | string | ⛔ | Filtro aplicado |
| `granularity` | string | ⛔ | Filtro aplicado |
| `weight` | string | ⛔ | Filtro aplicado |

**Comportamento:**

1. Filtra os registros da tabela `filter_product` pelos params (exceto `field`).
2. Extrai valores **distintos** do campo indicado em `field`.
3. Retorna um **array puro** (sem envelope).

**Formato de resposta:**

```json
[
  { "brand": "premier" },
  { "brand": "royal-canin" },
  { "brand": "golden" }
]
```

Cada item é um objeto com **apenas o campo `field`**.

**Exemplos:**

```bash
# Marcas disponíveis (sem filtros)
GET /api/v0/git branch -M main?field=brand
→ [ { "brand": "premier" }, { "brand": "royal-canin" }, ... ]

# Categorias disponíveis para Premier
GET /api/v0/filter_product?brand=premier&field=category
→ [ { "category": "racao-seca" }, { "category": "racao-umida" }, { "category": "petiscos" } ]

# Fases disponíveis para Premier + Ração Seca
GET /api/v0/filter_product?brand=premier&category=racao-seca&field=phase
→ [ { "phase": "filhote" }, { "phase": "adulto" }, { "phase": "senior" } ]

# Pesos para Premier + Ração Seca + Filhote + Pequenos
GET /api/v0/filter_product?brand=premier&category=racao-seca&phase=filhote&granularity=pequenos&field=weight
→ [ { "weight": "2.5kg" }, { "weight": "10kg" } ]
```

**Regras de negócio:**

- **`null` em `phase`/`granularity`:** significa "não se aplica" (ex: petisco não tem fase). O endpoint **ignora** esses valores ao extrair distintos.
- **Cascata resiliente:** se um nível retornar vazio, o front **pula** para o próximo. O backend **não precisa** saber disso — apenas retorna `[]` quando não há dados.
- **Filtros ausentes:** se um filtro não for enviado, ele não restringe o resultado.

---

### 3.2 `GET /api/v0/products_page`

**Descrição:** lista as ofertas de produtos, com filtros e paginação.

**Query params:**

| Param | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| `brand` | string | ⛔ | Filtro |
| `category` | string | ⛔ | Filtro |
| `phase` | string | ⛔ | Filtro |
| `granularity` | string | ⛔ | Filtro |
| `weight` | string | ⛔ | Filtro |
| `page` | number | ⛔ | Página (default 0) |
| `size` | number | ⛔ | Itens por página (default 12) |

**Comportamento:**

1. Filtra os produtos pelos params de filtro.
2. **Ordena por `price_per_unit` crescente** (menor preço por unidade primeiro).
3. Pagina usando `page` × `size`.
4. Retorna **envelope** com `{ items, page, size, total }`.

**Formato de resposta:**

```json
{
  "items": [
    {
      "id": "00000001-0000-0000-0000-000000000001",
      "name": "RAÇÃO PREMIER FILHOTES PEQUENOS 2.5KG",
      "brand": "premier",
      "category": "racao-seca",
      "phase": "filhote",
      "granularity": "pequenos",
      "weight": "2.5kg",
      "platform": "shopee",
      "seller_name": "Arruda PetShop",
      "link": "https://s.shopee.com.br/exemplo-01",
      "image_url": "https://cdn.exemplo.com/produto.jpg",
      "price": "98.90",
      "price_per_unit": "39.56",
      "package_size": "2.5",
      "package_unit": "kg",
      "created_at": "2026-10-01T01:01:10.962Z",
      "updated_at": "2026-10-01T01:01:10.962Z"
    }
  ],
  "page": 0,
  "size": 12,
  "total": 45
}
```

**Regras de negócio:**

- **Ordenação obrigatória:** por `price_per_unit` crescente. É o critério do negócio.
- **`null` em `phase`/`granularity`:** mantido no JSON (não remover).
- **`image_url`:** URL da imagem do produto (vinda do e-commerce). Pode ser `null` — o front trata.
- **`link`:** URL de afiliado (deve ser o link de compra do usuário, não o link direto do produto).
- **`total`:** total **após filtro**, antes de paginar.

**Exemplos:**

```bash
# Primeira página sem filtros
GET /api/v0/products_page?page=0&size=12

# Filtros aplicados
GET /api/v0/products_page?brand=premier&category=racao-seca&page=0&size=12

# Página 2
GET /api/v0/products_page?page=1&size=12
```

---

## 4. Modelos de dados

### 4.1 `ProductOfferDto`

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | string (UUID) | ID da linha de coleta |
| `name` | string | Nome do produto |
| `brand` | string | Marca (`premier`, `royal-canin`, ...) |
| `category` | string | Categoria (`racao-seca`, `racao-umida`, `petiscos`) |
| `phase` | string \| null | Fase (`filhote`, `adulto`, `senior`; `null` = não se aplica) |
| `granularity` | string \| null | Granularidade (`pequenos`, `medios`, `grandes`, `mini`; `null` = não se aplica) |
| `weight` | string | Peso como filtro (`2.5kg`, `10kg`) |
| `platform` | string | Plataforma (`shopee`, `mercadolivre`, `cobasi`, ...) |
| `seller_name` | string | Nome do vendedor |
| `link` | string | URL de afiliado (link de compra) |
| `image_url` | string \| null | URL da imagem do produto |
| `price` | string | Preço total do produto (NUMERIC → string) |
| `price_per_unit` | string | Preço por unidade-padrão (NUMERIC → string) |
| `package_size` | string | Tamanho da embalagem (NUMERIC → string) |
| `package_unit` | string | Unidade da embalagem (`kg`, `g`, `L`, `ml`) |
| `created_at` | string (ISO) | Data de criação |
| `updated_at` | string (ISO) | Data de atualização |

### 4.2 `FilterOptionDto`

| Campo | Tipo | Descrição |
|---|---|---|
| `<field>` | string | Valor do campo (ex: `"premier"`) |

**Nota:** a chave do objeto **é o nome do campo** indicado em `field` no request.

---

## 5. Regras de cálculo

### 5.1 `price_per_unit`

**Definição:** preço por **unidade-padrão** (kg para sólidos, L para líquidos).

**Fórmula:**

```
package_size_normalized = converter(package_size, package_unit) para unidade-padrão
price_per_unit = price / package_size_normalized
```

**Exemplos:**

| Anúncio | `package_size` | `package_unit` | `price` | Cálculo | `price_per_unit` |
|---|---|---|---|---|---|
| Ração 2,5 kg por R$ 98,90 | `2.5` | `kg` | `98.90` | `98.90 / 2.5` | `39.56` |
| Ração 500 g por R$ 15,00 | `500` | `g` | `15.00` | `15.00 / 0.5` | `30.00` |
| Ração 10 kg por R$ 289,90 | `10` | `kg` | `289.90` | `289.90 / 10` | `28.99` |

**Regra de conversão:**
- `g` → `kg` (dividir por 1000)
- `ml` → `L` (dividir por 1000)
- `kg`, `L` → mantém

**Unidade-padrão:**
- Produtos **sólidos** (ração seca, petiscos): `kg`
- Produtos **líquidos** (ração úmida): `L`
- **Regra de decisão:** o próprio backend decide baseado na categoria do produto.

### 5.2 Arredondamento

- `price_per_unit` com **2 casas decimais** (arredondamento padrão).
- Retornar como **string** (`"39.56"`).

### 5.3 Ordenação

- Sempre por `price_per_unit` **crescente**.
- **Nunca** por `price` absoluto. O negócio compara custo-benefício.

---

## 6. Cascata de filtros

### 6.1 Ordem dos níveis

```
brand → category → phase → granularity → weight
```

A ordem é **fixa** no front. O backend **não precisa** saber a ordem — ele só responde aos filtros já aplicados.

### 6.2 Fallback de níveis vazios

Se um nível retornar `[]` (sem opções), o front **pula** para o próximo.

**Exemplo:** Whiskas não tem categoria "petiscos". Ao selecionar Whiskas:
1. Front pede `/filter_product?brand=whiskas&field=category` → retorna `[]`.
2. Front **pula** para `phase`: `/filter_product?brand=whiskas&field=phase` → retorna dados.
3. Front renderiza "Fase" no lugar de "Categoria".

**O backend não precisa implementar isso.** Apenas retornar `[]` quando não houver dados.

---

## 7. Dados de exemplo (para validar)

### 7.1 Exemplo completo de `/filter_product`

**Request:**
```
GET /api/v0/filter_product?brand=premier&category=racao-seca&field=phase
```

**Response (200):**
```json
[
  { "phase": "filhote" },
  { "phase": "adulto" },
  { "phase": "senior" }
]
```

### 7.2 Exemplo completo de `/products_page`

**Request:**
```
GET /api/v0/products_page?brand=premier&page=0&size=12
```

**Response (200):**
```json
{
  "items": [
    {
      "id": "00000001-0000-0000-0000-000000000001",
      "name": "RAÇÃO PREMIER FILHOTES PEQUENOS 2.5KG",
      "brand": "premier",
      "category": "racao-seca",
      "phase": "filhote",
      "granularity": "pequenos",
      "weight": "2.5kg",
      "platform": "shopee",
      "seller_name": "Arruda PetShop",
      "link": "https://s.shopee.com.br/exemplo-01",
      "image_url": "https://cdn.exemplo.com/produto.jpg",
      "price": "98.90",
      "price_per_unit": "39.56",
      "package_size": "2.5",
      "package_unit": "kg",
      "created_at": "2026-10-01T01:01:10.962Z",
      "updated_at": "2026-10-01T01:01:10.962Z"
    }
  ],
  "page": 0,
  "size": 12,
  "total": 12
}
```

---

## 8. Casos de erro

| Situação | Status HTTP | Corpo |
|---|---|---|
| Endpoint inexistente | 404 | `{ "error": "Not found" }` |
| Método não permitido | 405 | `{ "error": "Method not allowed" }` |
| Erro interno | 500 | `{ "error": "Internal server error" }` |
| Parâmetro inválido | 400 | `{ "error": "<descrição>" }` |

**Nota:** o front **não exibe** mensagens de erro do backend. Mostra uma mensagem genérica ("Erro ao carregar ofertas").

---

## 9. Casos de teste para o backend

O backend **precisa** passar nestes testes:

- [ ] `/filter_product?field=brand` retorna todas as marcas distintas
- [ ] `/filter_product?brand=premier&field=category` retorna apenas categorias da Premier
- [ ] `/filter_product?brand=whiskas&field=category` retorna `[]` se Whiskas não tem categoria
- [ ] `/filter_product?brand=premier&category=racao-seca&field=phase` retorna apenas fases válidas
- [ ] `/filter_product?field=brand&unknown=value` ignora o filtro desconhecido
- [ ] `/products_page?page=0&size=12` retorna 12 itens ordenados por `price_per_unit`
- [ ] `/products_page?brand=premier` filtra corretamente
- [ ] `/products_page?page=100` retorna `items: []` (página além do total)
- [ ] `/products_page` ordena por `price_per_unit` **crescente**
- [ ] `price_per_unit` calculado corretamente para `g` e `ml`
- [ ] `total` reflete o total **após filtro**, antes de paginar

---

## 10. Roadmap (do backend)

Funcionalidades que o front **pode** precisar no futuro:

- [ ] **Filtro por termo de busca** (texto livre): `?q=racao+royal`
- [ ] **Filtro por faixa de preço**: `?price_min=50&price_max=200`
- [ ] **Ordenação alternativa**: `?sort=price&order=asc`
- [ ] **Agrupamento por produto**: retornar ofertas agrupadas por produto (evitar duplicatas visuais)
- [ ] **Cache de consultas** para otimização
- [ ] **Autenticação** para endpoints de escrita (se houver)

---

**Última atualização:** 2026-10-12
**Status:** Contrato ativo — o front consome exatamente este formato.
**Referência cruzada:** `AGENT.md`, `MOCK-SERVER.md`, `FILTERS.md`