[INDEX](../INDEX.md)

# MODELAGEM.md — Modelagem de dados do dominio

> Documento de referencia sobre DTOs, domain models, mappers e
> regras de calculo do dominio de produtos.

---

## 1. DTO vs Domain Model

### DTO (Data Transfer Object)

**O que e:** espelho **exato** do JSON da API.

**Caracteristicas:**

- snake_case (price_per_unit, seller_name)
- Tipos primitivos (string para numeros, ISO para datas)
- Pode ter campos que a UI nao usa
- **NUNCA** vaza para componentes

**Exemplo:**

    export interface ProductOfferDto {
      id: string;
      price: string;              // NUMERIC -> string
      price_per_unit: string;
      package_size: string;
      package_unit: string;
      created_at: string;         // ISO 8601
      // ...
    }

### Domain Model

**O que e:** modelo **interno** da aplicacao.

**Caracteristicas:**

- camelCase (pricePerUnit, sellerName)
- Tipos corretos (number para precos, Date para datas)
- Apenas campos que a UI consome
- E o que os componentes usam

**Exemplo:**

    export interface ProductOffer {
      id: string;
      price: number;
      pricePerUnit: number;
      packageSize: number;
      packageUnit: string;
      createdAt: Date;
      // ...
    }

---

## 2. Mappers

**Definicao:** funcoes **puras** que convertem DTO -> Domain.

**Regras:**

1. **Uma funcao por direcao:** toProductOffer(dto) e (se necessario) toProductOfferDto(model).
2. **Exporte a funcao** (fora da classe) para permitir testes isolados.
3. **Sem logica de negocio** — apenas conversao de shape.
4. **Nunca vaze snake_case** para o domain model.

**Exemplo:**

    export function toProductOffer(dto: ProductOfferDto): ProductOffer {
      return {
        id: dto.id,
        price: Number(dto.price),
        pricePerUnit: Number(dto.price_per_unit),
        packageSize: Number(dto.package_size),
        packageUnit: dto.package_unit,
        createdAt: new Date(dto.created_at),
        // ...
      };
    }

---

## 3. Campos do dominio de produtos

### 3.1 Identificacao

| Campo (DTO) | Campo (model) | Tipo | Descricao |
|---|---|---|---|
| id | id | string (UUID) | ID da linha de coleta |
| name | name | string | Nome do produto |
| brand | brand | string | Marca (premier, royal-canin) |
| category | category | string | Categoria (racao-seca, racao-umida, petiscos) |
| phase | phase | string ou null | Fase (filhote, adulto, senior) |
| granularity | granularity | string ou null | Granularidade (pequenos, medios, grandes, mini) |
| weight | weight | string | Peso como filtro (2.5kg, 10kg) |

### 3.2 E-commerce

| Campo (DTO) | Campo (model) | Tipo | Descricao |
|---|---|---|---|
| platform | platform | string | Plataforma (shopee, mercadolivre, ...) |
| seller_name | sellerName | string | Nome do vendedor |
| link | link | string | URL de afiliado |
| image_url | imageUrl | string ou null | URL da imagem |

### 3.3 Precos

| Campo (DTO) | Campo (model) | Tipo | Descricao |
|---|---|---|---|
| price | price | number | Preco total do produto |
| price_per_unit | pricePerUnit | number | Preco por unidade-padrao |
| package_size | packageSize | number | Tamanho da embalagem |
| package_unit | packageUnit | string | Unidade (kg, g, L, ml) |

### 3.4 Auditoria

| Campo (DTO) | Campo (model) | Tipo | Descricao |
|---|---|---|---|
| created_at | createdAt | Date | Data de criacao |
| updated_at | updatedAt | Date | Data de atualizacao |

---

## 4. Regras de calculo

### 4.1 price_per_unit

**Definicao:** preco por **unidade-padrao** (kg para solidos, L para liquidos).

**Formula:**

    package_size_normalized = converter(package_size, package_unit) para unidade-padrao
    price_per_unit = price / package_size_normalized

**Exemplos:**

| Anuncio | package_size | package_unit | price | price_per_unit |
|---|---|---|---|---|
| 2,5 kg por R$ 98,90 | 2.5 | kg | 98.90 | 39.56 |
| 500 g por R$ 15,00 | 500 | g | 15.00 | 30.00 |
| 10 kg por R$ 289,90 | 10 | kg | 289.90 | 28.99 |

### 4.2 Conversao de unidades

- g  -> kg (dividir por 1000)
- ml -> L  (dividir por 1000)
- kg, L -> mantem

### 4.3 Unidade-padrao

- **Produtos solidos** (racao seca, petiscos): kg
- **Produtos liquidos** (racao umida): L

### 4.4 Ordenacao

**Sempre** por price_per_unit **crescente**. O negocio compara custo-beneficio, nao preco absoluto.

---

## 5. null vs undefined vs string vazia

| Valor | Significado | Exemplo |
|---|---|---|
| null | "Nao se aplica" | Petisco nao tem fase |
| undefined | "Nao foi carregado" | Dado ausente no DTO |
| string vazia | "Vazio, mas existe" | — |

**Regra:** null = nao se aplica. Sempre.

---

## 6. Regras de filtro

### 6.1 Niveis e ordem

    brand -> category -> phase -> granularity -> weight

A ordem e fixa. O front decide quando mostrar cada nivel.

### 6.2 Cascata resiliente

Se um nivel retornar vazio (array vazio), o front **pula** para o proximo.

**Exemplo:** Whiskas nao tem categoria "petiscos":

1. Front pede category para Whiskas -> array vazio
2. Front pula e pede phase -> dados
3. Renderiza "Fase" no lugar de "Categoria"

### 6.3 Filtros enviados a API

Cada filtro e um **query param por igualdade**:

    GET /products_page?brand=premier&category=racao-seca

---

## 7. Referencias

- contratos/BACKEND-API.md — contrato completo
- guias/FILTERS.md — arquitetura de filtros
- dominio/GLOSSARIO.md — termos do dominio

---

**Ultima atualizacao:** 2026-10-12
