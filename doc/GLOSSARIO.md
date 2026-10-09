## [GLOSSÁRIO — DOMÍNIO DE PRODUTOS]

| Campo        | Tipo        | Significado                                         |
| ------------ | ----------- | --------------------------------------------------- |
| `id`         | UUID string | ID da linha de coleta (controle interno)            |
| `productId`  | string      | ID do produto na plataforma (Shopee, ML...)         |
| `sellerName` | string      | Nome da loja/vendedor                               |
| `wordSearch` | string      | Termo de busca que agrupa ofertas do mesmo conceito |
| `price`      | number      | Preço da oferta (2 casas decimais)                  |

### Regras de modelagem

- `wordSearch` é o **agrupador semântico** de ofertas. Nunca use `productId`
  para agrupar — ele é específico por plataforma.
- `id` é apenas controle de linha — nunca use na UI como identificador de produto.
- Enquanto o backend não agrupar, o front trabalha com `ProductOffer[]` flat.
- Quando o backend agrupar, criar `Product` (conceito) contendo `offers: ProductOffer[]`.

## [Filter]
```
┌─────────────────┐    escreve    ┌──────────────┐    lê    ┌───────────────────┐
│  FilterPanel    │ ────────────► │ FilterState  │ ───────► │ FilterApi         │
│  (UI, selects)  │               │ (signals)    │          │ (httpResource)    │
└─────────────────┘               └──────────────┘          └───────────────────┘
                                         │
                                         │ lê
                                         ▼
                                  ┌───────────────────┐
                                  │ ProductOfferApi   │
                                  │ (httpResource)    │
                                  └───────────────────┘
```