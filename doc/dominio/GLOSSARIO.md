[INDEX](../INDEX.md)

# GLOSSARIO.md — Termos do dominio

> Documento de referencia dos termos de negocio do projeto.
> Use como dicionario ao ler codigo, docs ou conversar com a publicitaria.

---

## 1. Conceitos do negocio

| Termo | Significado |
|---|---|
| **Racao** | Alimento industrializado para animais de estimacao (caes, gatos) |
| **E-commerce** | Plataforma de venda online (Shopee, Mercado Livre, Cobasi, etc) |
| **Oferta** | Um anuncio de um produto em uma plataforma, com preco e link |
| **Preco por unidade** | Preco dividido pela quantidade (R$/kg, R$/L) — permite comparar |
| **Menor preco** | Oferta com o menor `price_per_unit` entre as disponiveis |
| **Agregador** | Site que reune ofertas de multiplos e-commerces |

---

## 2. Niveis de filtro (cascata)

Ordem fixa: **marca -> categoria -> fase -> granularidade -> peso**

| Nivel | Descricao | Exemplos |
|---|---|---|
| **brand** (marca) | Fabricante do produto | `premier`, `royal-canin`, `golden`, `whiskas`, `pedigree`, `formula-natural` |
| **category** (categoria) | Tipo de produto | `racao-seca`, `racao-umida`, `petiscos` |
| **phase** (fase) | Estagio de vida do animal | `filhote`, `adulto`, `senior` |
| **granularity** (granularidade) | Tamanho do grao | `pequenos`, `medios`, `grandes`, `mini` |
| **weight** (peso) | Peso da embalagem | `0.5kg`, `1kg`, `2.5kg`, `10kg`, `15kg`, `20kg` |

**Nota:** `phase` e `granularity` podem ser `null` (ex: petiscos nao tem fase).

---

## 3. Campos do produto

### 3.1 Identificacao

| Campo (JSON) | Campo (TS) | Tipo | Significado |
|---|---|---|---|
| `id` | `id` | string (UUID) | ID da linha de coleta (controle interno) |
| `name` | `name` | string | Nome do produto (titulo completo) |
| `brand` | `brand` | string | Marca (usado como filtro) |
| `category` | `category` | string | Categoria (usado como filtro) |
| `phase` | `phase` | string ou null | Fase (usado como filtro) |
| `granularity` | `granularity` | string ou null | Granularidade (usado como filtro) |
| `weight` | `weight` | string | Peso como filtro (`"2.5kg"`) |

### 3.2 E-commerce

| Campo (JSON) | Campo (TS) | Tipo | Significado |
|---|---|---|---|
| `platform` | `platform` | string | Plataforma (`shopee`, `mercadolivre`, ...) |
| `seller_name` | `sellerName` | string | Nome do vendedor/loja |
| `link` | `link` | string | URL de afiliado (link de compra) |
| `image_url` | `imageUrl` | string ou null | URL da imagem do produto |

### 3.3 Precos

| Campo (JSON) | Campo (TS) | Tipo | Significado |
|---|---|---|---|
| `price` | `price` | number | Preco total do produto (o que o usuario paga) |
| `price_per_unit` | `pricePerUnit` | number | Preco por unidade-padrao (R$/kg, R$/L) |
| `package_size` | `packageSize` | number | Tamanho da embalagem (numerico) |
| `package_unit` | `packageUnit` | string | Unidade da embalagem (`kg`, `g`, `L`, `ml`) |

### 3.4 Auditoria

| Campo (JSON) | Campo (TS) | Tipo | Significado |
|---|---|---|---|
| `created_at` | `createdAt` | Date | Data de criacao do registro |
| `updated_at` | `updatedAt` | Date | Data de atualizacao |

---

## 4. Conceitos tecnicos

| Termo | Significado |
|---|---|
| **DTO** | Data Transfer Object — espelho do JSON da API (snake_case) |
| **Domain Model** | Modelo interno da app (camelCase, tipos corretos) |
| **Mapper** | Funcao pura que converte DTO -> Domain (`toProductOffer`) |
| **Envelope** | Resposta com `{ items, page, size, total }` (recursos `_page`) |
| **Array puro** | Resposta sem envelope (recursos sem `_page`) |
| **Cascata resiliente** | Se um nivel de filtro retornar vazio, o proximo e carregado |
| **queryUntil** | Query string com apenas os filtros dos niveis anteriores |
| **queryString** | Query string completa (filtros + page + size) |

---

## 5. Regras de modelagem

### 5.1 Sobre `id` vs `product_id`

- **`id`** — ID da **linha** de coleta (controle interno). Nunca usar na UI como identificador de produto.
- **`product_id`** — ID do produto na plataforma (Shopee, ML). Especifico por plataforma.

### 5.2 Sobre `word_search`

- **`word_search`** — termo usado para buscar o produto no e-commerce. **Especifico por plataforma**.
- **NAO usar `word_search` para agrupar** — dois e-commerces podem usar termos diferentes para o mesmo produto.

### 5.3 Sobre `price` vs `price_per_unit`

- **`price`** — preco absoluto da embalagem (o que o usuario paga).
- **`price_per_unit`** — preco por unidade-padrao (R$/kg, R$/L). **Este e o criterio de ordenacao.**

**Exemplo:**

| Anuncio | `price` | `package_size` | `package_unit` | `price_per_unit` |
|---|---|---|---|---|
| Racao X 2,5 kg | R$ 98,90 | 2.5 | kg | **R$ 39,56/kg** |
| Racao Y 10 kg | R$ 289,90 | 10 | kg | **R$ 28,99/kg** |

**Y e mais barata por kg**, mesmo tendo preco absoluto maior.

### 5.4 Sobre `null` vs `undefined`

- **`null`** — "nao se aplica" (ex: petisco nao tem fase).
- **`undefined`** — "nao foi carregado" (dado ausente).

**Regra:** `null` = nao se aplica. Sempre.

---

## 6. Abreviacoes usadas no projeto

| Abreviacao | Significado |
|---|---|
| **ML** | Mercado Livre |
| **DT** | Date (data) |
| **DTO** | Data Transfer Object |
| **SPA** | Single Page Application |
| **SSR** | Server-Side Rendering |
| **SSG** | Static Site Generation |
| **LGPD** | Lei Geral de Protecao de Dados (Brasil) |
| **SEO** | Search Engine Optimization |

---

## 7. Referencias

- dominio/MODELAGEM.md — modelagem completa dos dados
- contratos/BACKEND-API.md — contrato da API
- guias/FILTERS.md — arquitetura dos filtros

---

**Ultima atualizacao:** 2026-10-12
**Status:** Ativo — reflete o dominio atual
