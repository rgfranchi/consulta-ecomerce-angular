[INDEX](../INDEX.md)

# MOCK-SERVER.md — Servidor de Mock da API

> Documento de referência do mock server do projeto **consulta-ecomerce**.

---

## 1. Propósito

Simula a API de backend durante o desenvolvimento do front.
Um arquivo JSON por recurso, filtragem genérica por query params,
comportamento de resposta definido pelo nome do arquivo.

---

## 2. Localização

```
consulta-ecomerce/
├── src/                  ← Angular
├── mock-server/          ← Node independente
│   ├── server.js
│   ├── data/
│   │   ├── filter_product.json
│   │   └── products_page.json
│   └── ...
```

---

## 3. Como rodar

```bash
cd mock-server
npm install
cp .env.example .env
npm run dev
```

---

## 4. Contrato

```
GET /api/v0/<resource>?<filters>&field=<field>&page=<n>&size=<n>
```

| Parâmetro | Papel |
|---|---|
| `<resource>` | Último segmento do path = nome do arquivo em `data/` |
| `<filters>` | Cada param é um filtro por igualdade (`brand=premier`) |
| `field` | Retorna apenas valores distintos desse campo |
| `page` | Página (0-indexed). Só tem efeito em recursos paginados |
| `size` | Itens por página. Só tem efeito em recursos paginados |

---

## 5. Convenção de resposta — o nome do arquivo define o formato

| Sufixo do arquivo | Formato da resposta |
|---|---|
| `*_page.json` | **Envelope** `{ items, page, size, total }` |
| Demais arquivos | **Array puro** `[ ... ]` |

**Exemplos:**

| Arquivo | Endpoint | Resposta |
|---|---|---|
| `products_page.json` | `/products_page` | Envelope paginado |
| `filter_product.json` | `/filter_product` | Array puro |
| `orders_page.json` | `/orders_page` | Envelope paginado |

**Motivo:** o nome do arquivo **codifica o comportamento**.
Quem lê o repositório sabe o que esperar sem abrir o `server.js`.

---

## 6. Envelope (para recursos `*_page`)

```json
{
  "items": [ ... ],
  "page": 0,
  "size": 10,
  "total": 47
}
```

| Campo | Significado |
|---|---|
| `items` | Itens da página atual |
| `page` | Índice da página (0-indexed) |
| `size` | Itens por página |
| `total` | Total de itens **após filtro**, antes de paginar |

---

## 7. Regras

- Só aceita `GET`. Outros métodos → 405.
- Chave de filtro desconhecida → warn no log, ignora o filtro.
- `field` ignora valores `null`/`undefined`.
- `null` significa "não se aplica" (ex: petisco não tem fase).
- Paginação só é aplicada em recursos com sufixo `_page`.

---

## 8. Exemplos

### Filtro simples (array puro)
```bash
curl "http://localhost:3002/api/v0/filter_product?brand=premier"
```

### Valores distintos de um campo
```bash
curl "http://localhost:3002/api/v0/filter_product?brand=premier&field=phase"
# → [{ "phase": "filhote" }, { "phase": "adulto" }, { "phase": "senior" }]
```

### Lista paginada (envelope)
```bash
curl "http://localhost:3002/api/v0/products_page?brand=premier&size=3&page=0"
# → { "items": [...], "page": 0, "size": 3, "total": 2 }
```

### Chave desconhecida (aviso no log)
```bash
curl "http://localhost:3002/api/v0/filter_product?flavor=frango"
# → retorna tudo, loga [WARN] chave desconhecida
```

---

## 9. Arquivos de dados

### `data/filter_product.json`
Combinações válidas de atributos. **Array puro.**

```json
[
  { "brand": "premier", "category": "racao-seca", "phase": "filhote", "granularity": "pequenos", "weight": "2.5kg" }
]
```

### `data/products_page.json`
Produtos com campos de filtro + metadados. **Envelope paginado.**

```json
[
  { "id": "...", "name": "...", "brand": "premier", "category": "racao-seca", "phase": "filhote", "price": "98.90", ... }
]
```

> Nota: o arquivo é um **array**, mas a resposta é envelopada
> — o servidor adiciona `{ items, page, size, total }` na saída.

---

## 10. Adicionar/alterar dados

Edite o JSON. Como o `server.js` lê a cada request, não é preciso reiniciar.

---

## 11. Adicionar um novo recurso

1. Crie o arquivo em `data/`.
2. Nomeie com `_page` se quiser envelope paginado.
3. Nomeie sem sufixo se quiser array puro.
4. Não é preciso alterar o `server.js`.

---

## 12. Limitações conhecidas

| Limitação | Impacto |
|---|---|
| Sem autenticação | OK para dev |
| Sem lógica de negócio | Simples filtro por igualdade |
| Sem POST/PUT/DELETE | Só GET |
| Sem ordenação | Front ordena se precisar |

---

## 13. Roadmap

- [ ] Suporte a POST para testar mutações
- [ ] Ordenação (`sort=price&order=asc`)
- [ ] Filtros com operadores (`price_gte=100`)

---

**Última atualização:** 2026-10-05
**Status:** Ativo — estável
**Convenção:** `*_page.json` → envelope · demais → array puro