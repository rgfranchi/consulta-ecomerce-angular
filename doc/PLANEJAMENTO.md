[INDEX](INDEX.md)

# ROADMAP.md — Próximos passos do projeto

> Documento de referência para a evolução do projeto após a v1.
> Descreve funcionalidades planejadas, ideias e decisões pendentes.

---

## 1. Funcionalidades planejadas

### 1.1 Barra de consentimento de cookies

**Objetivo:** informar o usuário sobre o uso de cookies e obter consentimento, em conformidade com a LGPD (Lei Geral de Proteção de Dados — Brasil).

**Requisitos:**

- Exibir uma **barra** (topo ou rodapé) na primeira visita.
- Texto explicando o uso de cookies.
- Botão **Aceitar** (e possivelmente **Rejeitar** ou **Configurar**).
- **Persistir** a escolha em `localStorage`.
- **Não bloquear** a navegação até o consentimento (LGPD permite navegação).
- Link para **Política de Privacidade** (página futura).

**Considerações técnicas:**

- Componente reutilizável: `<app-cookie-banner />`.
- Renderizado no `App` (raiz) ou via `@defer`.
- Sem `provideClientHydration`, precisa cuidado com SSR futuro (mas não hoje).
- Persistência: `localStorage` com chave versionada (ex: `cookie-consent-v1`).

**Esboço visual:**

```
┌─────────────────────────────────────────────────────────────┐
│ 🍪 Usamos cookies para melhorar sua experiência. Saiba mais │
│                                        [Aceitar] [Rejeitar] │
└─────────────────────────────────────────────────────────────┘
```

---

### 1.2 Menu com itens adicionais

**Objetivo:** adicionar ao menu de navegação 2 itens informativos.

#### 1.2.1 "Sobre nós"

**Conteúdo:**

- Descrição dos objetivos do site.
- Como funciona a busca de preços.
- **Disclaimer de responsabilidade:**
  > "Os preços exibidos são coletados automaticamente dos e-commerces
  > parceiros e podem sofrer alterações sem aviso prévio. O preço final
  > e a disponibilidade são sempre os exibidos no site do parceiro no
  > momento da compra. Não nos responsabilizamos por divergências."
- Possível contato (e-mail, redes sociais).

#### 1.2.2 "Dicas"

**Estrutura sugerida:** página com **abas** (tabs).

**Abas planejadas:**

1. **Como utilizar o site**
   - Passo a passo de busca, filtros, comparação.

2. **Como fazer troca de ração**
   - Transição gradual (7-10 dias).
   - Proporção recomendada por dia.
   - Sinais de adaptação.

3. **Qualificação das rações**
   - Diferença entre **econômica**, **premium** e **superpremium**.
   - O que significam os termos "natural", "holístico", "grãos".
   - Como ler o rótulo.

4. **(Futura) Especialistas por espécie**
   - Cães × Gatos × Peixes — diferenças nutricionais.

**Considerações técnicas:**

- Cada aba pode ser um componente.
- Conteúdo **estático** (não vem de API).
- Possibilidade de **markdown** para facilitar edição futura.

---

## 2. Funcionalidades a considerar (backlog)
### 1.3 Sistema de lembrete de recompra

**Objetivo:** permitir que o usuario cadastre e-mail + data para ser
lembrado de recomprar um produto.

**Requisitos:**

- Formulario simples no card do produto ou em um modal.
- Campos: **e-mail** + **data do lembrete** + **produto referencia**.
- Validacao de e-mail.
- **Persistencia:** requer **backend** (armazenar e-mail + data + produto).
- **Job de envio:** backend precisa de um agendador (cron) para disparar e-mails.

**Consideracoes tecnicas:**

- **Front:** formulario + servico HTTP (POST /api/v0/reminders).
- **Backend:** nova tabela reminders + endpoint + agendador de e-mail.
- **LGPD:** consentimento explicito + possibilidade de descadastro.
- **E-mail:** template + link de descadastro.

**Fluxo do usuario:**

1. Usuario busca racao, filtra, ve a lista.
2. Clica em "Lembrar-me" em um produto.
3. Modal/pagina com: e-mail, data do lembrete (default +30 dias), confirmacao.
4. Backend salva.
5. Na data, backend envia e-mail com: nome do produto, link, link de descadastro.

**Fora de escopo (por enquanto):**

- Cadastro de usuario completo.
- Multiplos lembretes por e-mail.
- Personalizacao de frequencia.

**Prioridade:** media-alta (gera **retorno recorrente** do usuario).

**Beneficio de negocio:**

- Aumenta retencao.
- Cria canal direto de comunicacao.
- Reduz custo de aquisicao (recompra e mais barata).

---


### 2.1 SEO e compartilhamento

- [ ] **Meta tags dinâmicas** (`Title`, `Meta`, OpenGraph).
- [ ] **`og:image`** por produto (para compartilhamento em redes sociais).
- [ ] **Sitemap.xml** dinâmico.
- [ ] **SSR** completo (quando o negócio exigir).
- [ ] **Prerender** de rotas estáticas (`/`, `/sobre`, `/dicas`).

### 2.2 UX

- [ ] **Botões numéricos** de paginação (1, 2, 3, ...).
- [ ] **Seletor de `size`** (12, 24, 48 itens por página).
- [ ] **Filtro por faixa de preço** (`R$ 50-100`).
- [ ] **Filtro por termo de busca** (texto livre).
- [ ] **Ordenação alternativa** (menor preço, maior preço, mais recente).
- [ ] **Favoritos** (lista de produtos salvos em `localStorage`).
- [ ] **Histórico de buscas**.

### 2.3 Conteúdo

- [ ] **Página de Política de Privacidade.**
- [ ] **Página de Termos de Uso.**
- [ ] **Blog / artigos** (SEO + conteúdo).
- [ ] **Sistema de newsletter.**

### 2.4 Infraestrutura

- [ ] **Backend real** (implementar o contrato do `BACKEND-API.md`).
- [ ] **Autenticação** (se houver features premium).
- [ ] **Analytics** (Google Analytics, Plausible, ou similar).
- [ ] **Monitoramento de erros** (Sentry, etc).
- [ ] **CI/CD** (deploy automático).
- [ ] **Cache de CDN.**

---

## 3. Decisões pendentes

### 3.1 Nome e identidade visual

- [ ] Definir **nome definitivo** do site.
- [ ] Criar **logo** (com a publicitária).
- [ ] Definir **paleta de cores definitiva** (hoje está com placeholders).

### 3.2 Design

- [ ] Revisão visual completa com a **publicitária**.
- [ ] Definir **tipografia definitiva**.
- [ ] Criar **ícones específicos** para cada categoria/fase.
- [ ] Definir **imagens reais** dos produtos (via backend).

### 3.3 Tecnologia

- [ ] Avaliar **SSR** (Angular Universal) — depende do negócio.
- [ ] Avaliar **PWA** (funcionar offline).
- [ ] Avaliar **i18n** (múltiplos idiomas — PT/EN/ES).
- [ ] Avaliar **preferências do usuário** (localStorage para filtros salvos).

---

## 4. Ideias futuras (não priorizadas)

- **Comparador de produtos** (lado a lado).
- **Notificações de queda de preço** (e-mail quando o preço baixar).
- **Integração com redes sociais** (compartilhar produto).
- **Recomendações baseadas no histórico** (IA).
- **Sistema de reviews** dos produtos.
- **Área do usuário** (cadastro, favoritos, histórico).
- **Programa de afiliados** (se aplicável).
- **Chat de suporte.**

---

## 5. Ordem sugerida de implementação

Após a v1 estar estável:

1. **Backend real** — implementar o `BACKEND-API.md`.
2. **Cookie banner** — conformidade LGPD.
3. **Menu + Sobre + Dicas** — conteúdo e navegação.
4. **Meta tags** — SEO básico.
5. **Revisão visual** — com a publicitária.
6. **Refinamentos de UX** — botões numéricos, filtros adicionais.
7. **SEO avançado** — avaliar SSR.
8. **Backlog** — features específicas conforme demanda.

---

## 6. Referências

- `AGENT.md` — regras do projeto.
- `DESIGN.md` — design system.
- `BACKEND-API.md` — contrato front ↔ back.
- `MOCK-SERVER.md` — servidor de mock.
- `FILTERS.md` — arquitetura de filtros.

---

**Última atualização:** 2026-10-12
**Status:** Planejamento — não implementado