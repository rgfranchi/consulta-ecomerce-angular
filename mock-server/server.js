/**
 * MOCK SERVER — consulta-ecomerce
 *
 * Duas fontes de resposta:
 *  1. recordings/*.json        → gravações reais de interações HTTP (formato HAR-like)
 *  2. recordings/filters-manual.json → mocks manuais por rota + método
 *
 * Uso:
 *   npm start        → porta padrão 3002, sem watch
 *   npm run dev      → com auto-reload (WATCH=true)
 */

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

// const glob = require('glob');
// const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3002;
const WATCH = process.env.WATCH === 'true';
const DATA_DIR = path.resolve(__dirname, process.env.DATA_DIR || './data');

const RESPONSE_DELAY_MS = Number(process.env.RESPONSE_DELAY_MS) || 0;
const SLOW_ENDPOINTS = (process.env.SLOW_ENDPOINTS || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

async function maybeDelay(pathname) {
  if (RESPONSE_DELAY_MS === 0) return;
  const matches = SLOW_ENDPOINTS.some((p) => pathname.includes(p));
  if (matches) {
    console.log(`[DELAY] ${pathname} — ${RESPONSE_DELAY_MS}ms`);
    await new Promise((resolve) => setTimeout(resolve, RESPONSE_DELAY_MS));
  }
}

app.use(cors());

// ============================================================================
// Constantes
// ============================================================================
const RESERVED_PARAMS = new Set(['field', 'page', 'size']);
const PAGE_SUFFIX = '_page';
const DEFAULT_PAGE_SIZE = 10;

// ============================================================================
// Helpers
// ============================================================================

/** Lê um JSON de data/<name>.json. Retorna null se não existir. */
function readData(name) {
  const file = path.join(DATA_DIR, `${name}.json`);
  if (!fs.existsSync(file)) return null;
  try {
    return JSON.parse(fs.readFileSync(file, 'utf-8'));
  } catch (err) {
    console.error(`[ERROR] ${name}.json inválido:`, err.message);
    return null;
  }
}

/**
 * Aplica filtros por igualdade.
 * - Ignora params reservados (field, page, size).
 * - Se a chave não existir em nenhum objeto, loga warn e ignora.
 */
function applyFilters(rows, params) {
  let result = rows;

  for (const [key, value] of params.entries()) {
    if (RESERVED_PARAMS.has(key)) continue;

    const hasKey = rows.some((r) => key in r);
    if (!hasKey) {
      console.warn(`[WARN] chave de filtro desconhecida '${key}' — ignorando`);
      continue;
    }

    result = result.filter((r) => r[key] === value);
  }

  return result;
}

/**
 * Retorna apenas valores distintos de um campo.
 * Ignora null/undefined.
 */
function distinctField(rows, field) {
  const seen = new Set();
  const out = [];
  for (const row of rows) {
    const value = row[field];
    if (value === null || value === undefined) continue;
    if (seen.has(value)) continue;
    seen.add(value);
    out.push({ [field]: value });
  }
  return out;
}

/** Envelopa a resposta com paginação. */
function paginate(rows, params) {
  const page = Math.max(0, Number(params.get('page') ?? 0));
  const sizeRaw = params.get('size');
  const size = sizeRaw ? Math.max(1, Number(sizeRaw)) : rows.length || DEFAULT_PAGE_SIZE;

  const start = page * size;
  const items = rows.slice(start, start + size);

  return {
    items,
    page,
    size,
    total: rows.length,
  };
}

/** Decide se o recurso deve retornar envelope paginado. */
function shouldPaginate(resource) {
  return resource.endsWith(PAGE_SUFFIX);
}

// ============================================================================
// Middleware único
// ============================================================================
app.use(async (req, res) => {
  const start = Date.now();
  const fullUrl = req.protocol + '://' + req.get('host') + req.originalUrl;
  const urlObj = new URL(fullUrl);
  const pathname = urlObj.pathname;
  const params = urlObj.searchParams;

  // Aplica delay
  await maybeDelay(pathname);

  // Só GET
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Only GET is supported' });
    log(req.method, pathname, 405, start, 'METHOD');
    return;
  }

  // Extrai o último segmento: /api/v0/filter_product → filter_product
  const match = pathname.match(/^\/api\/v0\/([a-z_]+)\/?$/);
  if (!match) {
    res.status(404).json({ error: 'Not found', pathname });
    log(req.method, pathname, 404, start, 'ROUTE');
    return;
  }

  const resource = match[1];
  const rows = readData(resource);

  if (!rows) {
    res.status(404).json({ error: `No data file for '${resource}'` });
    log(req.method, pathname, 404, start, 'NO-DATA');
    return;
  }

  if (!Array.isArray(rows)) {
    res.status(500).json({ error: `${resource}.json is not an array` });
    log(req.method, pathname, 500, start, 'BAD-DATA');
    return;
  }

  // Filtra
  let filtered = applyFilters(rows, params);

  // Field (distinct)
  const field = params.get('field');
  if (field) {
    filtered = distinctField(filtered, field);
  }

  // Resposta — decidida pela convenção de nome do arquivo
  if (shouldPaginate(resource)) {
    res.status(200).json(paginate(filtered, params));
    log(req.method, pathname, 200, start, 'PAGED');
  } else {
    res.status(200).json(filtered);
    log(req.method, pathname, 200, start, field ? 'FIELD' : 'FILTER');
  }
});

// ============================================================================
// Log resumido
// ============================================================================
function log(method, pathname, status, start, source) {
  const ms = Date.now() - start;
  const icon = status >= 400 ? '✘' : '✔';
  console.log(`${icon} [${status}] ${method} ${pathname} (${ms}ms) · ${source}`);
}

// ============================================================================
// Auto-reload + start
// ============================================================================
(async () => {
  if (WATCH) {
    try {
      const chokidarModule = await import('chokidar');
      const chokidar = chokidarModule.default || chokidarModule;
      chokidar
        .watch(DATA_DIR, { ignored: /(^|[\/\\])\../, persistent: true })
        .on('change', (filePath) => {
          console.log(
            `[WATCH] alterado: ${path.basename(filePath)} (recarregamento é automático na próxima request)`,
          );
        });
      console.log('[WATCH] ativo — arquivos em data/ são lidos a cada request');
    } catch (err) {
      console.warn('[WATCH] desabilitado:', err.message);
    }
  }

  app.listen(PORT, () => {
    console.log(`\n🚀 Mock server: http://localhost:${PORT}`);
    console.log(`📁 Data dir: ${DATA_DIR}`);
    console.log(`👀 Watch: ${WATCH ? 'ON' : 'OFF'}\n`);
  });
})();
