[INDEX](INDEX.md)

# DESIGN.md — PetPrice (placeholder)

> Documento de Design System do projeto. Define identidade visual, tokens e regras
> de estilo. Toda decisão visual deve seguir este documento.

---

## 1. Filosofia de Design

- **Confiança:** o usuário precisa sentir segurança nos preços exibidos.
- **Limpeza:** layout respirável, sem poluição visual.
- **Afeto animal:** cores acolhedoras, formas suaves, elementos que remetem a pets.

**Referências visuais (a preencher com a publicitária):**
- (TBD)

---

## 2. Identidade Visual

### 2.1 Nome e Logo
- **Nome provisório:** PetPrice
- **Logo:** TBD (aguardando definição da publicitária)

### 2.2 Paleta de Cores (Direção A)

| Token | Uso | Hex |
|---|---|---|
| `primary` | Confiança, CTAs principais, nav | `#2563EB` (azul) |
| `primary-dark` | Hover do primary | `#1D4ED8` |
| `secondary` | Natureza, saúde, preços | `#059669` (verde) |
| `secondary-dark` | Hover do secondary | `#047857` |
| `accent` | Energia, destaques, badges | `#F59E0B` (âmbar) |
| `accent-dark` | Hover do accent | `#D97706` |
| `neutral-50` | Fundo geral | `#F9FAFB` |
| `neutral-100` | Fundo de cards | `#F3F4F6` |
| `neutral-200` | Bordas sutis | `#E5E7EB` |
| `neutral-500` | Texto secundário | `#6B7280` |
| `neutral-700` | Texto de corpo | `#374151` |
| `neutral-900` | Texto de título | `#111827` |
| `success` | Confirmação | `#059669` |
| `warning` | Alerta | `#F59E0B` |
| `danger` | Erro | `#DC2626` |

### 2.3 Tipografia

| Uso | Fonte | Peso |
|---|---|---|
| Títulos | Inter | 600, 700 |
| Corpo | Inter | 400, 500 |
| Destaques | Inter | 600 |

**Escala:**
- `text-xs` — 12px
- `text-sm` — 14px
- `text-base` — 16px
- `text-lg` — 18px
- `text-xl` — 20px
- `text-2xl` — 24px
- `text-3xl` — 30px
- `text-4xl` — 36px

### 2.4 Espaçamento (base 4px)

`1 = 4px` · `2 = 8px` · `3 = 12px` · `4 = 16px` · `6 = 24px` · `8 = 32px` · `12 = 48px` · `16 = 64px`

### 2.5 Bordas e Sombras

| Token | Valor |
|---|---|
| `rounded-sm` | 4px |
| `rounded-md` | 6px |
| `rounded-lg` | 8px |
| `rounded-xl` | 12px |
| `shadow-sm` | sutil |
| `shadow-md` | média |
| `shadow-lg` | elevada |

---

## 3. Componentes

### 3.1 Botões

| Variante | Fundo | Texto | Uso |
|---|---|---|---|
| Primary | `primary` | branco | CTA principal |
| Secondary | `secondary` | branco | Ações secundárias |
| Ghost | transparente | `primary` | Ações terciárias |
| Danger | `danger` | branco | Ações destrutivas |

**Estados:** default · hover · active · disabled

### 3.2 Card de Produto

- Fundo branco, `rounded-lg`, `shadow-sm`
- Padding interno: `p-4`
- Emoji à esquerda (tamanho `text-3xl`)
- Nome em `text-base font-semibold`
- Subtítulo em `text-sm text-neutral-500`

### 3.3 Lista de Preços

- Fundo `neutral-50`, `rounded-md`
- Cada linha: e-commerce à esquerda, preço à direita (verde, `font-semibold`)
- Data da coleta em `text-xs text-neutral-500`

---

## 4. Tailwind — Configuração de Tokens

Cores, fontes e espaçamentos customizados ficarão no arquivo de tema do Tailwind
(ou via `@theme` no Tailwind v4).

```css
/* Exemplo de uso no template */
<button class="bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-md">
  Ver preços
</button>
```

---

## 5. Regras para IA (Ollama / Qwen / DeepSeek)

- **SEMPRE** usar classes Tailwind em vez de CSS solto.
- **NUNCA** hardcodar hex — usar os tokens definidos na seção 2.2.
- **NUNCA** usar `!important`.
- **SEMPRE** mobile-first (começar pelo layout menor, depois `md:` / `lg:`).
- Componentes com nome semântico (ex: `ProductCard`, não `Div1`).
- Classes longas podem ser extraídas com `@apply` no SCSS do componente.

---

## 6. Anti-Patterns

- ❌ CSS inline (`style="..."`)
- ❌ Hex hardcoded (`#2563EB` direto no HTML)
- ❌ Múltiplos frameworks CSS misturados
- ❌ Classes customizadas sem necessidade
- ❌ Sobrescrever estilos do Tailwind com `!important`

---

## 7. Referências

- Tailwind CSS Docs: https://tailwindcss.com/docs
- Tailwind Play (sandbox): https://play.tailwindcss.com
- Angular + Tailwind Guide: https://v20.angular.dev/guide/tailwind

---

**Última atualização:** 2026-10-03
**Status:** Rascunho — aguardando definições da publicitária
**Escopo:** PetPrice (placeholder)

## [SEO E COMPARTILHAMENTO — v1]

- **Meta tags dinâmicas:** a implementar.
- **OpenGraph (`og:title`, `og:image`, `og:description`):** a implementar.
- **SSR:** fora de escopo na v1.
- **Prioridade:** funcionalidade primeiro; SEO na v2.