# Consulta E-commerce

> Agregador de preços de ração para pets. Busca ofertas em múltiplos
> e-commerces (Shopee, Mercado Livre, Amazon, etc.), permitindo ao
> usuário comparar preços por unidade (R$/kg) e escolher o melhor.

---

## O que é

Um site de **busca de melhores preços** de ração para cachorro
(futuramente gato, peixe, etc). O usuário:

1. Filtra por marca, categoria, fase, granularidade e peso.
2. Vê a lista de ofertas ordenadas pelo **menor preço por kg**.
3. Clica em uma oferta e vai direto para o e-commerce.

**Futuro:** cadastro de "lembre-me" para recompra.

---

## Stack

| Camada | Tecnologia |
|---|---|
| Front | Angular v22.2.0 + Signals |
| Estilo | Tailwind CSS v4 |
| Icones | Tabler Icons |
| Mock server | Node.js + Express |
| Linguagem | TypeScript |
| Node | v24.21.0 |

---

## Como rodar

### Pre-requisitos

- Node.js v24+
- npm ou yarn

### Instalacao

    npm install
    cd mock-server && npm install && cd ..

### Ambiente de desenvolvimento

**Terminal 1 - mock server:**

    cd mock-server
    npm run dev

**Terminal 2 - front Angular:**

    npm start

Abra http://localhost:4200.

### Outros ambientes

    npm run start:real   # API real de desenvolvimento
    npm run build:prod   # build de producao

---

## Estrutura do projeto

    consulta-ecomerce/
    ├── src/                    <- codigo Angular
    │   └── app/
    │       ├── config/         <- configuracoes (filtros, icones, i18n)
    │       ├── core/           <- singletons, modelos globais
    │       ├── shared/         <- componentes/pipes reutilizaveis
    │       └── features/       <- features (home, products, ...)
    ├── mock-server/            <- servidor Node com dados fake
    ├── doc/                    <- documentacao (comece pelo INDEX.md)
    ├── public/                 <- assets estaticos (imagens, etc)
    └── ...

---

## Documentacao

**Comece por:** [doc/INDEX.md](doc/INDEX.md)

Documentos principais:

| Documento | O que e |
|---|---|
| [doc/AGENT.md](doc/AGENT.md) | Regras de codigo (para IA) |
| [doc/DESIGN.md](doc/DESIGN.md)  | Design system |
| [doc/INDEX.md](doc/INDEX.md)  | Menu completo |

---

## Estado do projeto

**v1 em desenvolvimento.** Funcionalidades implementadas:

- Busca com filtros em cascata
- Lista de ofertas com preco por unidade
- Paginacao
- Layout responsivo (Tailwind)
- Mock server para desenvolvimento

**Proximos passos:** veja doc/PLANEJAMENTO.md

---

## Licenca

[TBD]
