#!/usr/bin/env node
'use strict';
/* TurboRouter — servidor. Sem dependências externas (Node 18+). */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const CAT = require('./public/catalog.js');

const PORT = Number(process.env.PORT) || 2942;
const HOST = process.env.HOST || '127.0.0.1';
const DEFAULT_PASSWORD = '12345678';
const ROOT = __dirname;
const PUBLIC = path.join(ROOT, 'public');
const DATA_DIR = path.join(ROOT, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const SECRET_FILE = path.join(DATA_DIR, 'secret.key');
const SESSION_MS = 7 * 24 * 3600 * 1000;
const DEFAULT_TIMEOUT = 5000;
const MAX_BODY = 2 * 1024 * 1024;
const PROVIDERS = new Map(CAT.providers.map(p => [p.id, p]));
const SETTINGS_DEFAULT = { timeoutMs: DEFAULT_TIMEOUT, maxAttempts: 0, detailedLogs: true };
function settingsOf(u) { return { ...SETTINGS_DEFAULT, ...(u.settings || {}) }; }
function detailOf(cfg, attempts) { return cfg.detailedLogs ? attempts : []; }

/* Provedores de chat que funcionam sem chave: já entram configurados. */
const KEYLESS_IDS = ['ai-horde', 'pollinations-ai'];
function ensureKeyless(u) {
  let changed = false;
  for (const pid of KEYLESS_IDS) {
    const p = PROVIDERS.get(pid);
    if (!p || !p.baseUrl || u.connections[pid]) continue;
    u.connections[pid] = { base: '', enabled: true, models: [], disabledModels: [], keyless: true };
    changed = true;
  }
  if (changed) save();
}

/* Consumo de tokens por modelo. Usa o campo usage do provedor; sem ele, estima pelo tamanho do texto. */
function estimateOf(body, out) {
  const prompt = Math.ceil(JSON.stringify(body.messages || []).length / 4);
  let content = out;
  try { const j = JSON.parse(out); content = (j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content) || ''; } catch (e) { /* não é JSON */ }
  return { prompt, completion: Math.ceil(String(content).length / 4) };
}
function streamUsage(tail) {
  let p = null, c = null;
  for (const m of tail.matchAll(/"prompt_tokens":\s*(\d+)/g)) p = +m[1];
  for (const m of tail.matchAll(/"completion_tokens":\s*(\d+)/g)) c = +m[1];
  return p !== null && c !== null ? { prompt_tokens: p, completion_tokens: c } : null;
}
function recordUsage(u, provider, model, usage, est) {
  u.usage = u.usage || {};
  const k = provider + '::' + model;
  const e = u.usage[k] || (u.usage[k] = { provider, model, requests: 0, prompt: 0, completion: 0, total: 0, estimated: false });
  const exact = !!(usage && typeof usage.prompt_tokens === 'number' && typeof usage.completion_tokens === 'number');
  const p = exact ? usage.prompt_tokens : est.prompt;
  const c = exact ? usage.completion_tokens : est.completion;
  e.requests++; e.prompt += p; e.completion += c; e.total += p + c;
  if (!exact) e.estimated = true;
  save();
}

/* ===== Banco (arquivo JSON) ===== */
fs.mkdirSync(DATA_DIR, { recursive: true });
let db = { users: [], sessions: {} };
try { db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); } catch (e) { /* primeiro uso */ }
if (!db.users.length) {
  const salt = crypto.randomBytes(16).toString('hex');
  db.users.push({ id: crypto.randomBytes(8).toString('hex'), salt,
    hash: crypto.scryptSync(DEFAULT_PASSWORD, salt, 64).toString('hex'), createdAt: new Date().toISOString(),
    connections: {}, combos: [], keys: [], mustChangePassword: true });
}
let saveTimer = null;
if (db.users[0]) ensureKeyless(db.users[0]);
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2)), 30);
}

/* ===== Criptografia das chaves dos provedores (AES-256-GCM) ===== */
function masterKey() {
  if (process.env.TURBO_SECRET) return crypto.createHash('sha256').update(process.env.TURBO_SECRET).digest();
  if (!fs.existsSync(SECRET_FILE)) fs.writeFileSync(SECRET_FILE, crypto.randomBytes(32).toString('hex'), { mode: 0o600 });
  return crypto.createHash('sha256').update(fs.readFileSync(SECRET_FILE, 'utf8').trim()).digest();
}
const MK = masterKey();
function encrypt(text) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', MK, iv);
  const enc = Buffer.concat([c.update(text, 'utf8'), c.final()]);
  return [iv, c.getAuthTag(), enc].map(b => b.toString('base64')).join('.');
}
function decrypt(blob) {
  const [iv, tag, enc] = blob.split('.').map(s => Buffer.from(s, 'base64'));
  const d = crypto.createDecipheriv('aes-256-gcm', MK, iv);
  d.setAuthTag(tag);
  return Buffer.concat([d.update(enc), d.final()]).toString('utf8');
}

/* ===== Utilitários ===== */
const sha256 = s => crypto.createHash('sha256').update(s).digest('hex');
const id = (n = 8) => crypto.randomBytes(n).toString('hex');
function hashPassword(pw, salt) { return crypto.scryptSync(pw, salt, 64).toString('hex'); }
function send(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}
function readJson(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > MAX_BODY) { reject(new Error('payload muito grande')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); } catch (e) { reject(new Error('JSON inválido')); } });
    req.on('error', reject);
  });
}
const mask = k => (k && k.length > 8) ? '••••' + k.slice(-4) : (k ? '••••' : '');

/* ===== Autenticação do painel (sessão por token) ===== */
function sessionUser(req) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : '';
  const s = db.sessions[token];
  if (!s || s.exp < Date.now()) return null;
  return db.users.find(u => u.id === s.userId) || null;
}
function newSession(userId) {
  const token = id(32);
  db.sessions[token] = { userId, exp: Date.now() + SESSION_MS };
  save();
  return token;
}

/* ===== Chaves de API do TurboRouter (sk-tr-...) ===== */
function userByApiKey(token) {
  const hash = sha256(token);
  for (const u of db.users) {
    const k = u.keys.find(k => k.hash === hash);
    if (k) return { user: u, key: k };
  }
  return null;
}

/* ===== Logs em memória (últimas 200 requisições) ===== */
const LOGS = [];
function addLog(entry) { LOGS.unshift(entry); if (LOGS.length > 200) LOGS.length = 200; }

/* ===== Roteador com fallback ===== */
function isRoutable(p, conn) {
  if (!p || p.compat === 'none') return false;
  if (!conn || conn.enabled === false) return false;
  const base = conn.base || p.baseUrl || '';
  return !!base && base.indexOf('{') === -1;
}
function headersFor(p, conn, key) {
  const h = { 'Content-Type': 'application/json' };
  if (key) h['Authorization'] = 'Bearer ' + key;
  return h;
}

async function routeChat(req, res, user, combo, body) {
  const wantStream = !!body.stream;
  const cfg = settingsOf(user);
  const timeoutMs = Number(combo.timeoutMs) || cfg.timeoutMs;
  const steps = cfg.maxAttempts > 0 ? combo.steps.slice(0, cfg.maxAttempts) : combo.steps;
  const attempts = [];
  const started = Date.now();
  const logBase = { at: new Date().toISOString(), userId: user.id, combo: combo.name };

  for (const step of steps) {
    const p = PROVIDERS.get(step.provider);
    const conn = (user.connections || {})[step.provider];
    const label = { provider: step.provider, model: step.model };
    if (!isRoutable(p, conn)) { attempts.push({ ...label, error: 'indisponível (desconectado ou não compatível)' }); continue; }

    const base = (conn.base || p.baseUrl).replace(/\/$/, '');
    const key = conn.keyEnc ? decrypt(conn.keyEnc) : '';
    const payload = { ...body, model: step.model };
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), timeoutMs);
    let upstream;
    try {
      upstream = await fetch(base + '/chat/completions', {
        method: 'POST', headers: headersFor(p, conn, key), body: JSON.stringify(payload), signal: ctl.signal
      });
    } catch (e) {
      clearTimeout(timer);
      attempts.push({ ...label, error: e.name === 'AbortError' ? 'sem resposta em ' + timeoutMs + 'ms' : e.message });
      continue;
    }
    if (!upstream.ok) {
      clearTimeout(timer);
      attempts.push({ ...label, error: 'HTTP ' + upstream.status });
      continue;
    }

    if (wantStream && upstream.body) {
      /* Streaming: o primeiro pedaço precisa chegar no prazo; depois o stream segue até o fim. */
      const reader = upstream.body.getReader();
      let first;
      try { first = await reader.read(); }
      catch (e) { clearTimeout(timer); attempts.push({ ...label, error: e.name === 'AbortError' ? 'sem resposta em ' + timeoutMs + 'ms' : e.message }); continue; }
      clearTimeout(timer);
      // Só chega aqui se esta tentativa venceu: as anteriores já foram abortadas e descartadas.
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive',
        'X-TurboRouter-Provider': step.provider, 'X-TurboRouter-Model': step.model });
      const dec = new TextDecoder(); let tail = ''; let bytes = 0;
      const feed = buf => { const txt = dec.decode(buf, { stream: true }); bytes += txt.length; tail = (tail + txt).slice(-4000); };
      if (!first.done) { feed(first.value); res.write(Buffer.from(first.value)); }
      res.on('close', () => reader.cancel().catch(() => {}));
      const promptEst = Math.ceil(JSON.stringify(body.messages || []).length / 4);
      (async () => {
        try { for (;;) { const r = await reader.read(); if (r.done) break; feed(r.value); res.write(Buffer.from(r.value)); } }
        catch (e) { /* conexão do provedor caiu no meio */ }
        finally {
          res.end();
          recordUsage(user, step.provider, step.model, streamUsage(tail), { prompt: promptEst, completion: Math.ceil(bytes / 4) });
        }
      })();
      addLog({ ...logBase, winner: label, attempts: detailOf(cfg, attempts), ms: Date.now() - started, stream: true });
      return;
    }

    /* Sem streaming: o corpo inteiro precisa chegar no prazo. */
    let text;
    try { text = await upstream.text(); }
    catch (e) { clearTimeout(timer); attempts.push({ ...label, error: e.name === 'AbortError' ? 'sem resposta em ' + timeoutMs + 'ms' : e.message }); continue; }
    clearTimeout(timer);
    let usage = null; try { usage = JSON.parse(text).usage || null; } catch (e) { /* resposta não JSON */ }
    recordUsage(user, step.provider, step.model, usage, estimateOf(body, text));
    res.writeHead(200, { 'Content-Type': 'application/json', 'X-TurboRouter-Provider': step.provider, 'X-TurboRouter-Model': step.model });
    res.end(text);
    addLog({ ...logBase, winner: label, attempts: detailOf(cfg, attempts), ms: Date.now() - started, stream: false });
    return;
  }

  addLog({ ...logBase, winner: null, attempts: detailOf(cfg, attempts), ms: Date.now() - started, stream: wantStream });
  send(res, 502, { error: { message: 'Todos os provedores do combo falharam.', type: 'all_providers_failed', attempts } });
}

/* ===== Rotas ===== */
async function api(req, res, url) {
  const p = url.pathname;
  const m = req.method;

  if (m === 'POST' && p === '/api/login') {
    const { password } = await readJson(req);
    const u = db.users[0];
    if (!u || hashPassword(password || '', u.salt) !== u.hash) return send(res, 401, { error: 'Senha incorreta.' });
    const token = newSession(u.id);
    return send(res, 200, { token, user: { id: u.id, mustChangePassword: !!u.mustChangePassword } });
  }

  const user = sessionUser(req);
  if (!user) return send(res, 401, { error: 'Não autenticado.' });

  if (m === 'POST' && p === '/api/logout') {
    const token = (req.headers.authorization || '').slice(7);
    delete db.sessions[token]; save();
    return send(res, 200, { ok: true });
  }
  if (m === 'POST' && p === '/api/password') {
    const { current, next } = await readJson(req);
    if (hashPassword(current || '', user.salt) !== user.hash) return send(res, 403, { error: 'Senha atual incorreta.' });
    if (!next || next.length < 8) return send(res, 400, { error: 'A nova senha precisa ter pelo menos 8 caracteres.' });
    user.salt = crypto.randomBytes(16).toString('hex');
    user.hash = hashPassword(next, user.salt);
    user.mustChangePassword = false; save();
    return send(res, 200, { ok: true });
  }
  if (m === 'PUT' && p === '/api/settings') {
    const body = await readJson(req);
    const cur = settingsOf(user);
    const next = {
      timeoutMs: body.timeoutMs !== undefined ? Math.min(Math.max(Number(body.timeoutMs) || cur.timeoutMs, 1000), 60000) : cur.timeoutMs,
      maxAttempts: body.maxAttempts !== undefined ? Math.min(Math.max(parseInt(body.maxAttempts, 10) || 0, 0), 50) : cur.maxAttempts,
      detailedLogs: body.detailedLogs !== undefined ? !!body.detailedLogs : cur.detailedLogs
    };
    user.settings = next; save();
    return send(res, 200, next);
  }
  if (m === 'GET' && p === '/api/me') return send(res, 200, { user: { id: user.id, mustChangePassword: !!user.mustChangePassword } });

  if (m === 'GET' && p === '/api/state') {
    const connections = {};
    for (const [pid, c] of Object.entries(user.connections)) {
      connections[pid] = { base: c.base || '', enabled: c.enabled !== false, keyMask: c.keyEnc ? mask(decrypt(c.keyEnc)) : '',
        models: c.models || [], disabledModels: c.disabledModels || [], modelsFetchedAt: c.modelsFetchedAt || null };
    }
    return send(res, 200, {
      connections, combos: user.combos, settings: settingsOf(user),
      keys: user.keys.map(k => ({ id: k.id, name: k.name, prefix: k.prefix, comboId: k.comboId, createdAt: k.createdAt })),
      catalog: { version: CAT.version, updatedAt: CAT.updatedAt, providers: CAT.providers }
    });
  }

  if (m === 'PUT' && p.startsWith('/api/connections/') && !p.endsWith('/models')) {
    const pid = decodeURIComponent(p.slice('/api/connections/'.length));
    if (!PROVIDERS.has(pid)) return send(res, 404, { error: 'Provedor desconhecido.' });
    const body = await readJson(req);
    const cur = user.connections[pid] || {};
    const next = { ...cur, base: (body.base || '').trim(), enabled: body.enabled !== false };
    if (typeof body.key === 'string' && body.key.trim()) next.keyEnc = encrypt(body.key.trim());
    if (!next.keyEnc && cur.keyEnc) next.keyEnc = cur.keyEnc;
    user.connections[pid] = next; save();
    return send(res, 200, { ok: true });
  }

  if (m === 'DELETE' && p.startsWith('/api/connections/')) {
    const pid = decodeURIComponent(p.slice('/api/connections/'.length));
    delete user.connections[pid]; save();
    return send(res, 200, { ok: true });
  }

  if (m === 'POST' && p.startsWith('/api/connections/') && p.endsWith('/models')) {
    const pid = decodeURIComponent(p.slice('/api/connections/'.length, -'/models'.length));
    const prov = PROVIDERS.get(pid); const conn = user.connections[pid];
    if (!prov || !conn) return send(res, 404, { error: 'Conecte o provedor antes.' });
    const base = (conn.base || prov.baseUrl || '').replace(/\/$/, '');
    if (!base || base.indexOf('{') !== -1) return send(res, 400, { error: 'Preencha a URL base.' });
    const key = conn.keyEnc ? decrypt(conn.keyEnc) : '';
    try {
      const r = await fetch(base + '/models', { headers: key ? { Authorization: 'Bearer ' + key } : {}, signal: AbortSignal.timeout(10000) });
      if (!r.ok) return send(res, 502, { error: 'O provedor respondeu HTTP ' + r.status + '.' });
      const j = await r.json();
      const list = (j.data || j.models || []).map(x => (typeof x === 'string' ? x : x.id)).filter(Boolean);
      conn.models = [...new Set(list)]; conn.modelsFetchedAt = new Date().toISOString(); save();
      return send(res, 200, { count: conn.models.length });
    } catch (e) {
      return send(res, 502, { error: 'Não consegui buscar os modelos: ' + e.message });
    }
  }

  if (m === 'PUT' && p.endsWith('/models') && p.startsWith('/api/connections/')) {
    const pid = decodeURIComponent(p.slice('/api/connections/'.length, -'/models'.length));
    const conn = user.connections[pid];
    if (!conn) return send(res, 404, { error: 'Conexão não encontrada.' });
    const body = await readJson(req);
    conn.disabledModels = Array.isArray(body.disabledModels) ? body.disabledModels : [];
    save();
    return send(res, 200, { ok: true });
  }

  if (m === 'POST' && p === '/api/combos') {
    const body = await readJson(req);
    if (!body.name || !Array.isArray(body.steps) || !body.steps.length) return send(res, 400, { error: 'Dê um nome e pelo menos um modelo.' });
    const combo = { id: id(), name: String(body.name).trim().slice(0, 60), steps: body.steps.map(s => ({ provider: String(s.provider), model: String(s.model) })),
      timeoutMs: body.timeoutMs ? Math.min(Math.max(Number(body.timeoutMs), 1000), 60000) : null, createdAt: new Date().toISOString() };
    user.combos.push(combo); save();
    return send(res, 201, combo);
  }
  if (m === 'PUT' && p.startsWith('/api/combos/')) {
    const cid = p.slice('/api/combos/'.length);
    const c = user.combos.find(x => x.id === cid);
    if (!c) return send(res, 404, { error: 'Combo não encontrado.' });
    const body = await readJson(req);
    if (body.name) c.name = String(body.name).trim().slice(0, 60);
    if (Array.isArray(body.steps)) c.steps = body.steps.map(s => ({ provider: String(s.provider), model: String(s.model) }));
    if (body.timeoutMs) c.timeoutMs = Math.min(Math.max(Number(body.timeoutMs), 1000), 60000);
    save();
    return send(res, 200, c);
  }
  if (m === 'DELETE' && p.startsWith('/api/combos/')) {
    const cid = p.slice('/api/combos/'.length);
    user.combos = user.combos.filter(x => x.id !== cid);
    user.keys.forEach(k => { if (k.comboId === cid) k.comboId = null; });
    save();
    return send(res, 200, { ok: true });
  }

  if (m === 'POST' && p === '/api/keys') {
    const body = await readJson(req);
    if (!user.combos.some(c => c.id === body.comboId)) return send(res, 400, { error: 'Escolha um combo.' });
    const token = 'sk-tr-' + id(24);
    const k = { id: id(), name: String(body.name || 'Chave').trim().slice(0, 60), prefix: token.slice(0, 10) + '…', hash: sha256(token),
      comboId: body.comboId, createdAt: new Date().toISOString() };
    user.keys.push(k); save();
    return send(res, 201, { id: k.id, name: k.name, prefix: k.prefix, comboId: k.comboId, createdAt: k.createdAt, token });
  }
  if (m === 'PUT' && p.startsWith('/api/keys/')) {
    const kid = p.slice('/api/keys/'.length);
    const k = user.keys.find(x => x.id === kid);
    if (!k) return send(res, 404, { error: 'Chave não encontrada.' });
    const body = await readJson(req);
    if (body.comboId && user.combos.some(c => c.id === body.comboId)) k.comboId = body.comboId;
    save();
    return send(res, 200, { ok: true });
  }
  if (m === 'DELETE' && p.startsWith('/api/keys/')) {
    const kid = p.slice('/api/keys/'.length);
    user.keys = user.keys.filter(x => x.id !== kid); save();
    return send(res, 200, { ok: true });
  }

  if (m === 'GET' && p === '/api/usage') {
    const rows = Object.values(user.usage || {}).sort((a, b) => b.total - a.total);
    const totals = rows.reduce((t, r) => ({ requests: t.requests + r.requests, prompt: t.prompt + r.prompt, completion: t.completion + r.completion, total: t.total + r.total }), { requests: 0, prompt: 0, completion: 0, total: 0 });
    return send(res, 200, { rows, totals });
  }
  if (m === 'DELETE' && p === '/api/usage') { user.usage = {}; save(); return send(res, 200, { ok: true }); }

  if (m === 'GET' && p === '/api/logs') {
    return send(res, 200, { logs: LOGS.filter(l => l.userId === user.id).slice(0, 100) });
  }

  return send(res, 404, { error: 'Rota não encontrada.' });
}

async function openai(req, res, url) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : '';
  const found = token ? userByApiKey(token) : null;
  if (!found) return send(res, 401, { error: { message: 'Chave de API inválida.', type: 'invalid_api_key' } });
  const combo = found.user.combos.find(c => c.id === found.key.comboId);

  if (req.method === 'GET' && url.pathname === '/v1/models') {
    const data = combo ? [{ id: combo.name, object: 'model', owned_by: 'turborouter' }] : [];
    return send(res, 200, { object: 'list', data });
  }
  if (req.method === 'POST' && url.pathname === '/v1/chat/completions') {
    if (!combo) return send(res, 400, { error: { message: 'Esta chave não tem combo associado.' } });
    if (!combo.steps.length) return send(res, 400, { error: { message: 'O combo está vazio.' } });
    let body;
    try { body = await readJson(req); } catch (e) { return send(res, 400, { error: { message: e.message } }); }
    return routeChat(req, res, found.user, combo, body);
  }
  return send(res, 404, { error: { message: 'Rota não encontrada.' } });
}

/* ===== Arquivos estáticos ===== */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };
function serveStatic(res, pathname) {
  let file = path.normalize(path.join(PUBLIC, pathname === '/' ? 'index.html' : pathname));
  if (!file.startsWith(PUBLIC)) return send(res, 403, { error: 'Proibido.' });
  fs.readFile(file, (err, data) => {
    if (err) { return fs.readFile(path.join(PUBLIC, 'index.html'), (e2, d2) => { if (e2) return send(res, 404, { error: 'Não encontrado.' }); res.writeHead(200, { 'Content-Type': MIME['.html'] }); res.end(d2); }); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    if (url.pathname.startsWith('/v1/')) return await openai(req, res, url);
    if (url.pathname.startsWith('/api/')) return await api(req, res, url);
    return serveStatic(res, url.pathname);
  } catch (e) {
    console.error(e);
    if (!res.headersSent) send(res, 500, { error: 'Erro interno: ' + e.message });
  }
});

server.listen(PORT, HOST, () => {
  console.log('TurboRouter rodando em http://localhost:' + PORT);
  console.log('Endpoint OpenAI-compatível: http://localhost:' + PORT + '/v1');
  if (db.users.some(u => u.mustChangePassword)) console.log('Primeiro acesso: senha padrão ' + DEFAULT_PASSWORD + ' (troque em Configurações).');
});
