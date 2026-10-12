[INDEX](../INDEX.md)

# ESTRUTURA.md — Estrutura de pastas e convencoes

> Documento de referencia sobre como o codigo esta organizado.

---

## 1. Visao geral

    src/app/
    ├── config/          <- configuracoes (JSONs + tipos)
    ├── core/            <- singletons, modelos globais
    ├── shared/          <- componentes/pipes/diretivas reutilizaveis
    └── features/        <- features (home, products, ...)

---

## 2. config/ — configuracoes

**Regra:** config/ contem **apenas dados** (JSONs + tipos).

    config/
    ├── i18n/
    │   └── humanize-pt-br.json      <- dicionario de textos
    └── (por feature)

**Configuracoes especificas de uma feature** moram dentro da feature:

    features/products/config/
    ├── filters.json                  <- definicao dos niveis de filtro
    └── filter-icons.json             <- icones por valor

---

## 3. core/ — infraestrutura global

**Regra:** core/ contem **singletons globais** e **modelos compartilhados**.

    core/
    ├── models/
    │   └── page.ts                   <- modelo generico de paginacao
    └── services/
        └── api.ts                    <- wrapper HTTP

**Quando usar core/:**

- Modelo usado por 2+ features.
- Servico que existe uma unica vez.
- Guard, interceptor, etc.

---

## 4. shared/ — reutilizavel

**Regra:** shared/ contem **pecas reutilizaveis** que podem aparecer em qualquer feature.

    shared/
    ├── directives/
    │   └── img-fallback.directive.ts
    └── pipes/
        └── humanize.pipe.ts

**Quando usar shared/:**

- Componente/diretiva/pipe usado em 2+ features.
- Utilitario puro.

---

## 5. features/ — funcionalidades

**Regra:** cada feature e **autossuficiente**.

    features/<feature>/
    ├── pages/                        <- rotas (componentes roteados)
    │   └── <feature>-page/
    ├── components/                   <- pecas da feature
    │   └── <component>/
    ├── config/                       <- configs especificas
    ├── models/                       <- DTOs e models da feature
    ├── mappers/                      <- funcoes puras de conversao
    ├── services/                     <- servicos da feature
    ├── <feature>.routes.ts
    └── <feature>.ts                  <- ponto de entrada (se houver)

---

## 6. Pages vs Components

| Conceito | O que e | Onde mora |
|---|---|---|
| Page | Componente que e **rota**. Orquestra outros componentes. | pages/ |
| Component | Peca reutilizavel ou pedaco de uma pagina. | components/ |

**Regras:**

- Uma **pagina NUNCA** e usada como componente dentro de outra pagina.
- Um **componente PODE** ser usado em varias paginas.
- **Adicionar uma nova rota** = criar uma nova pagina em pages/.

**Exemplo:**

    features/products/
    ├── pages/
    │   └── product-search-page/      <- rota /products
    ├── components/
    │   ├── filter-panel/             <- usado pela product-search-page
    │   ├── product-offer-list/       <- usado pela product-search-page
    │   └── pagination-controls/      <- reutilizavel

---

## 7. Path aliases

Configurados em tsconfig.json:

    {
      "paths": {
        "@app/*":      ["src/app/*"],
        "@config/*":   ["src/app/config/*"],
        "@core/*":     ["src/app/core/*"],
        "@shared/*":   ["src/app/shared/*"],
        "@features/*": ["src/app/features/*"],
        "@env/*":      ["src/environments/*"]
      }
    }

**Uso:**

    import { Api } from '@core/services/api';
    import { ProductOffer } from '@features/products/models/product-offer';
    import { HumanizePipe } from '@shared/pipes/humanize.pipe';

**Nunca use caminhos relativos longos** (../../../../shared/...).

---

## 8. Convencoes de nomes de arquivo

| Tipo | Sufixo | Exemplo |
|---|---|---|
| Componente | (nenhum) | user-profile.ts |
| HTML do componente | (mesmo nome base) | user-profile.html |
| CSS do componente | (mesmo nome base) | user-profile.css |
| DTO | -dto | product-dto.ts |
| Mapper | -mapper | product-mapper.ts |
| Servico | -api ou -service | product-api.ts |
| Estado | -state ou -store | filter-state.ts |
| Rotas | .routes | auth.routes.ts |
| Pipe | .pipe | humanize.pipe.ts |
| Diretiva | .directive | img-fallback.directive.ts |
| Testes | .spec | user-profile.spec.ts |

**Regra:** kebab-case com traco para separadores semanticos. Ponto so para sufixos tecnicos (.pipe, .spec, .routes).

---

## 9. Componentes com selector vs sem selector

| Tipo | selector? |
|---|---|
| Pagina (rota) | NAO |
| Componente usado em template | app-<nome> |
| Componente raiz (App) | app-root |

**Motivo:** componentes roteados sao instanciados pelo roteador (nao precisam de tag). Componentes usados em templates precisam.

---

## 10. Quando criar .css

- **NAO criar .css** quando o Tailwind resolve 100% do estilo.
- **Criar .css** apenas quando houver:
  - @keyframes (animacoes)
  - Seletores complexos (:has(), :nth-child() avancado)
  - Estilos que Tailwind nao cobre

---

## 11. Referencias

- AGENT.md — regras gerais
- guias/FILTERS.md — arquitetura de filtros

---

**Ultima atualizacao:** 2026-10-12
