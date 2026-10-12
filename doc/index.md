[README](../README.md)


# INDEX — Documentacao do Projeto

> Menu de acesso a toda a documentacao. Comece por aqui.

---

## Documentos principais

| Documento | Para quem | O que e |
|---|---|---|
| [AGENT.md](AGENT.md) | IA + devs | Regras de codigo, nomenclatura, arquitetura |
| [DESIGN.md](DESIGN.md) | Designers + devs | Design system (cores, tipografia, componentes) |
| [PLANEJAMENTO.md](PLANEJAMENTO.md) | Todos | Roadmap e funcionalidades futuras |

---

## Guias (como fazer)

| Documento | O que e |
|---|---|
| [guias/CONFIGURACAO.md](guias/CONFIGURACAO.md) | Como configurar e rodar o projeto |
| [guias/ESTRUTURA.md](guias/ESTRUTURA.md) | Estrutura de pastas, pages vs components, path aliases |
| [guias/MOCK-SERVER.md](guias/MOCK-SERVER.md) | Como funciona o servidor de mock |
| [guias/FILTERS.md](guias/FILTERS.md) | Arquitetura dos filtros em cascata |
| [guias/RENDERIZACAO.md](guias/RENDERIZACAO.md) | SPA, SSR, hidratacao — decisao e roadmap |

---

## Contratos (com outros times)

| Documento | Para quem | O que e |
|---|---|---|
| [contratos/BACKEND-API.md](contratos/BACKEND-API.md) | Time de back | Contrato da API (endpoints, formatos) |

---

## Dominio (regras de negocio)

| Documento | O que e |
|---|---|
| [dominio/MODELAGEM.md](dominio/MODELAGEM.md) | DTOs, domain models, regras de calculo |
| [dominio/GLOSSARIO.md](dominio/GLOSSARIO.md) | Termos do dominio (racao, fase, granularidade) |

---

## Fluxo sugerido de leitura

### Sou novo no projeto

1. [README](../README.md) — visao geral
2. [guias/CONFIGURACAO.md](guias/CONFIGURACAO.md) — como rodar
3. [guias/ESTRUTURA.md](guias/ESTRUTURA.md) — como o codigo esta organizado
4. [AGENT.md](AGENT.md) — regras de codigo

### Vou mexer nos filtros

1. [guias/FILTERS.md](guias/FILTERS.md) — arquitetura
2. [contratos/BACKEND-API.md](contratos/BACKEND-API.md) — endpoints

### Vou mexer no back-end

1. [contratos/BACKEND-API.md](contratos/BACKEND-API.md) — contrato
2. [dominio/MODELAGEM.md](dominio/MODELAGEM.md) — modelagem de dados

### Vou mexer no visual

1. [DESIGN.md](DESIGN.md) — design system
2. [AGENT.md](AGENT.md) — regras de Tailwind

---

## Convencoes dos documentos

- Todos em Markdown.
- Nomes em MAIUSCULAS (AGENT.md, DESIGN.md).
- Um arquivo por topico especifico.
- Documentos grandes divididos em subpastas (guias/, contratos/, dominio/).
- Ultima atualizacao no rodape de cada arquivo.

---

**Ultima atualizacao:** 2026-10-12
