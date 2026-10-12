[INDEX](../INDEX.md)

# RENDERIZACAO.md — SPA, SSR e hidratacao

> Documento de referencia sobre a decisao de renderizacao do projeto.
> Explica as opcoes, a decisao atual e o roadmap futuro.

---

## 1. O que e SPA, SSR, SSG

### SPA (Single Page Application)

**Renderizacao no navegador.**

1. O servidor envia HTML minimo + JavaScript.
2. O JS baixa, executa e **monta a pagina** no navegador.
3. O usuario ve a pagina depois do JS carregar.

**Vantagens:** simples, barato (CDN), codigo puro.
**Desvantagens:** SEO limitado, primeira renderizacao lenta.

### SSR (Server-Side Rendering)

**Renderizacao no servidor a cada request.**

1. O servidor (Node) executa o Angular.
2. Monta o HTML **completo**.
3. Envia para o navegador.
4. O JS baixa em paralelo e "hidrata" a pagina.

**Vantagens:** SEO completo, primeira renderizacao instantanea.
**Desvantagens:** complexidade, custo de servidor, codigo SSR-safe.

### SSG (Static Site Generation)

**Renderizacao no build time.**

1. No `ng build`, o Angular gera **1 HTML por rota**.
2. Deploy em CDN.
3. Usuario recebe HTML puro.

**Vantagens:** extremamente rapido.
**Desvantagens:** nao serve para conteudo dinamico.

### Hidratacao

**Reconectar o HTML do servidor com o Angular no cliente.**

Sem hidratacao, o Angular **recria o DOM do zero**. Com hidratacao, ele **reaproveita** o HTML existente.

**So faz sentido com SSR/SSG.**

---

## 2. Decisao do projeto

### Estado atual (v1)

| Aspecto | Valor |
|---|---|
| Modo | SPA (Single Page Application) |
| SSR | NAO |
| Hidratacao | NAO (provideClientHydration removido) |
| Motivo | Manter baixa complexidade e baixo custo na primeira versao |

### Por que nao SSR agora

1. **Custo de infraestrutura** — precisa de servidor Node.
2. **Complexidade de codigo** — codigo precisa ser SSR-safe.
3. **Foco atual** — funcionalidade primeiro.
4. **Nao ha urgencia** — o site ainda nao esta em producao.

### Por que nao usar provideClientHydration

- **Sem SSR**, nao ha hidratacao.
- **Sem hidratacao**, provideClientHydration causa **erros** (NG0500).
- **ngSkipHydration** e ignorado sem SSR.

**Se voce vir provideClientHydration no codigo, e bug — remova.**

---

## 3. Impacto no SEO

### O que o SPA resolve

| Bot | Executa JS? | Consequencia |
|---|---|---|
| Googlebot | Sim | Indexa bem |
| Bingbot | Sim | Indexa bem |
| Facebook / WhatsApp | Nao | Preview quebrado |
| Twitter / X | Nao | Preview quebrado |
| LinkedIn | Nao | Preview quebrado |

**Problema real:** quando alguem compartilha `meusite.com/products` no WhatsApp, o preview mostra **titulo generico, sem imagem, sem descricao**.

### Mitigacao parcial (sem SSR)

1. **Meta tags dinamicas** (Title, Meta) — melhora Google.
2. **OpenGraph** (og:title, og:image) — alguns bots conseguem ler.
3. **Prerender** de rotas estaticas (/, /sobre) — HTML pre-gerado.

**Nao resolve completamente** o compartilhamento social.

### Solucao definitiva

**SSR.** Quando o compartilhamento em redes sociais for prioridade estrategica.

---

## 4. Roadmap

### Fase 1 — v1 (atual)

- SPA puro.
- Meta tags em implementacao futura.
- Sem SSR.

### Fase 2 — v1.1

- **Meta tags dinamicas** por rota.
- **OpenGraph** para preview.
- **Sitemap.xml** dinamico.

### Fase 3 — v2 (quando o negocio exigir)

- **SSR completo** (Angular Universal).
- provideClientHydration() reativado.
- Deploy em servidor Node ou serverless.

---

## 5. Pre-requisitos para migrar para SSR

Antes de migrar, o codigo precisa ser **SSR-safe**:

- [ ] Sem window, localStorage, document no nivel de modulo.
- [ ] Sem Math.random() ou Date.now() no template.
- [ ] Imports condicionais quando necessario (isPlatformBrowser).
- [ ] Servidor Node (ou serverless).
- [ ] provideClientHydration() no app.config.ts.
- [ ] Validacao completa de todos os componentes.

---

## 6. Referencias

- Angular SSR Guide: https://angular.dev/guide/ssr
- Angular Hydration: https://angular.dev/guide/hydration
- AGENT.md — regras gerais

---

**Ultima atualizacao:** 2026-10-12
**Status:** Decisao ativa — SSR para v2
