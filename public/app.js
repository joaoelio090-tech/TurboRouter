(function () {
  'use strict';

  const CAT = window.TURBO_CATALOG;
  const $ = id => document.getElementById(id);
  const TOKEN_KEY = 'turborouter_token';
  const LANG_KEY = 'turborouter_lang';
  const GITHUB_URL = 'https://github.com/joaoelio090-tech/TurboRouter';
  const DEFAULT_PORT = 2942;
  const PRINCIPAIS = ['anthropic', 'google-gemini', 'groq', 'cloudflare-workers-ai', 'nvidia-nim', 'cohere',
    'pollinations-ai', 'inferbase', 'mistral-ai', 'openrouter', 'openai', 'deepseek', 'cerebras', 'xai', 'perplexity'];

  let token = localStorage.getItem(TOKEN_KEY) || '';
  let state = null;          // resposta de /api/state
  let me = null;
  let view = 'endpoint';
  let tab = 'todos';         // filtro do cabeçalho: todos | gratuitos | pagos | locais
  let search = '';
  let lang = localStorage.getItem(LANG_KEY) || 'pt';
  const BASE = location.origin + '/v1';
  const ROOT = location.origin;

  /* ===== Ícones (16x16, stroke 1.75, estilo Lucide) ===== */
  const ICONS = {
    bolt: '<path d="M9.2 1.5 3.6 9h4.1l-1 5.5 5.6-7.5H7.7z"/>',
    key: '<circle cx="5.5" cy="10.5" r="3"/><path d="M7.8 8.2 13.5 2.5M11.2 4.8l1.6 1.6M9.7 6.3l1.2 1.2"/>',
    plug: '<path d="M6 2v3M10 2v3M4 5h8v2.5a4 4 0 0 1-8 0V5zM8 11.5V14"/>',
    layers: '<path d="M8 2 14 5 8 8 2 5z"/><path d="m2 8.5 6 3 6-3M2 11.5l6 3 6-3"/>',
    terminal: '<rect x="1.8" y="2.8" width="12.4" height="10.4" rx="2"/><path d="m4.5 6.5 2 1.8-2 1.8M8.5 10.5h3"/>',
    list: '<path d="M5.5 4h8.5M5.5 8h8.5M5.5 12h8.5"/><path d="M2.5 4h.01M2.5 8h.01M2.5 12h.01"/>',
    gear: '<circle cx="8" cy="8" r="2.2"/><path d="M8 1.8v1.6M8 12.6v1.6M1.8 8h1.6M12.6 8h1.6M3.6 3.6l1.1 1.1M11.3 11.3l1.1 1.1M3.6 12.4l1.1-1.1M11.3 4.7l1.1-1.1"/>',
    search: '<circle cx="7" cy="7" r="4.5"/><path d="m10.4 10.4 3.1 3.1"/>',
    copy: '<rect x="5.2" y="5.2" width="8.3" height="8.3" rx="1.6"/><path d="M3.3 10.8V3.6A1.6 1.6 0 0 1 4.9 2h7.2"/>',
    check: '<path d="M3 8.5 6.5 12 13 4.5"/>',
    ext: '<path d="M9 2.5h4.5V7M13.5 2.5 7.5 8.5M11.5 9.5V13a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5V5a.5.5 0 0 1 .5-.5h3.5"/>',
    plus: '<path d="M8 3v10M3 8h10"/>',
    heart: '<path d="M8 13.4s-5.4-3.2-5.4-7A2.9 2.9 0 0 1 8 4.6a2.9 2.9 0 0 1 5.4 1.8c0 3.8-5.4 7-5.4 7z"/>',
    star: '<path d="m8 2 1.8 3.7 4 .6-2.9 2.8.7 4L8 11.2 4.4 13.1l.7-4L2.2 6.3l4-.6z"/>',
    trash: '<path d="M2.8 4.2h10.4M6.4 4.2V2.8h3.2v1.4M4.4 4.2l.6 8.6h6l.6-8.6"/>',
    edit: '<path d="M10.4 3.2 12.8 5.6 6 12.4H3.6V10z"/>',
    x: '<path d="M4 4l8 8M12 4l-8 8"/>',
    chevron: '<path d="M4 6l4 4 4-4"/>',
    logout: '<path d="M6 2.5H3.5a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1H6M10.5 11.5 14 8l-3.5-3.5M14 8H6"/>',
    lock: '<rect x="3.5" y="7" width="9" height="6.5" rx="1.5"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/>',
    globe: '<circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2c2 2.2 2 9.8 0 12M8 2c-2 2.2-2 9.8 0 12"/>',
    refresh: '<path d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 2.5v2.5H11"/>',
    power: '<path d="M8 2v5.5M5.2 4.2a5 5 0 1 0 5.6 0"/>',
    info: '<circle cx="8" cy="8" r="6"/><path d="M8 7.2V11M8 5h.01"/>',
    eye: '<path d="M1.8 8s2.3-4 6.2-4 6.2 4 6.2 4-2.3 4-6.2 4-6.2-4-6.2-4z"/><circle cx="8" cy="8" r="2"/>',
    eyeOff: '<path d="M2.5 2.5l11 11M6.6 6.6A2 2 0 0 0 9.4 9.4M4.3 4.5C2.8 5.7 1.8 8 1.8 8s2.3 4 6.2 4c1.2 0 2.2-.4 3-.9M7.5 4.1c.2 0 .3 0 .5 0 3.9 0 6.2 4 6.2 4s-.6 1-1.7 2"/>',
    up: '<path d="M8 13V3M4.5 6.5 8 3l3.5 3.5"/>',
    down: '<path d="M8 3v10M4.5 9.5 8 13l3.5-3.5"/>',
    chart: '<path d="M2.5 13.5h11M4.5 11V8.5M8 11V4.5M11.5 11V6.8"/>'
  };
  function icon(name) {
    return '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }
  function hydrate(root) {
    (root || document).querySelectorAll('[data-icon]').forEach(n => { n.innerHTML = icon(n.dataset.icon); });
    (root || document).querySelectorAll('[data-icon-copy]').forEach(n => { if (!n.dataset.done) { n.innerHTML = icon('copy'); n.dataset.done = '1'; } });
  }

  /* ===== Textos (PT / EN) ===== */
  const T = {
    pt: {
      'nav.endpoint': 'Endpoint & Chave', 'nav.providers': 'Provedores', 'nav.combos': 'Combos',
      'nav.agents': 'Agentes', 'nav.logs': 'Logs', 'nav.usage': 'Tokens', 'nav.settings': 'Configurações',
      'side.endpoint': 'Endpoint ativo', 'side.port': 'Configurar porta / host',
      'filter.all': 'Todos', 'filter.free': 'Gratuitos', 'filter.trial': 'Trials', 'filter.paid': 'Pagos', 'filter.local': 'Locais',
      'support': 'Apoiar / GitHub', 'search.ph': 'Buscar',
      'block.main': 'Principais', 'block.free': 'Gratuitos', 'block.trial': 'Trials', 'block.paid': 'Pagos', 'block.local': 'Locais',
      'auth.sub': 'Digite a senha para acessar o painel.', 'auth.password': 'Senha', 'auth.enter': 'Entrar',
      'auth.first': 'Primeiro acesso: senha padrão 12345678. Troque em Configurações.',
      'btn.copy': 'Copiar', 'btn.copied': 'Copiado', 'btn.add': 'Adicionar', 'btn.save': 'Salvar',
      'btn.cancel': 'Cancelar', 'btn.close': 'Fechar', 'btn.delete': 'Apagar', 'btn.edit': 'Editar',
      'btn.revoke': 'Revogar', 'btn.logout': 'Sair', 'btn.newCombo': 'Novo combo', 'btn.genKey': 'Gerar chave',
      'btn.getKey': 'Obter API Key', 'btn.addKey': 'Adicionar chave', 'btn.fetch': 'Buscar modelos',
      'btn.disconnect': 'Desconectar', 'btn.port': 'Configurar porta / host', 'btn.update': 'Atualizar senha',
      'v.endpoint': ['Endpoint & Chave', 'Use este endereço em qualquer cliente compatível com OpenAI.'],
      'v.providers': ['Provedores', 'Conecte suas chaves e escolha os modelos que o roteador pode usar.'],
      'v.combos': ['Combos', 'Ordem de tentativa: se um modelo demorar ou falhar, o próximo é usado.'],
      'v.agents': ['Agentes', 'Configure seus agentes de código para usar o TurboRouter.'],
      'v.usage': ['Consumo de tokens', 'Entrada, saída e total por modelo, a partir das respostas dos provedores.'],
      'v.logs': ['Logs', 'Últimas requisições, com o provedor que respondeu e as tentativas.'],
      'v.settings': ['Configurações', 'Fallback, logs e segurança da conta.'],
      'hdr.url': 'URL base (OpenAI)', 'hdr.anthropic': 'URL base (Anthropic)', 'hdr.keys': 'Suas chaves', 'hdr.newKey': 'Gerar nova chave'
    },
    en: {
      'nav.endpoint': 'Endpoint & Key', 'nav.providers': 'Providers', 'nav.combos': 'Combos',
      'nav.agents': 'Agents', 'nav.logs': 'Logs', 'nav.usage': 'Tokens', 'nav.settings': 'Settings',
      'side.endpoint': 'Active endpoint', 'side.port': 'Configure port / host',
      'filter.all': 'All', 'filter.free': 'Free', 'filter.trial': 'Trials', 'filter.paid': 'Paid', 'filter.local': 'Local',
      'support': 'Support / GitHub', 'search.ph': 'Search',
      'block.main': 'Main', 'block.free': 'Free', 'block.trial': 'Trials', 'block.paid': 'Paid', 'block.local': 'Local',
      'auth.sub': 'Enter the password to access the dashboard.', 'auth.password': 'Password', 'auth.enter': 'Sign in',
      'auth.first': 'First access: default password 12345678. Change it in Settings.',
      'btn.copy': 'Copy', 'btn.copied': 'Copied', 'btn.add': 'Add', 'btn.save': 'Save',
      'btn.cancel': 'Cancel', 'btn.close': 'Close', 'btn.delete': 'Delete', 'btn.edit': 'Edit',
      'btn.revoke': 'Revoke', 'btn.logout': 'Sign out', 'btn.newCombo': 'New combo', 'btn.genKey': 'Generate key',
      'btn.getKey': 'Get API Key', 'btn.addKey': 'Add key', 'btn.fetch': 'Fetch models',
      'btn.disconnect': 'Disconnect', 'btn.port': 'Configure port / host', 'btn.update': 'Update password',
      'v.endpoint': ['Endpoint & Key', 'Use this address in any OpenAI-compatible client.'],
      'v.providers': ['Providers', 'Connect your keys and choose the models the router can use.'],
      'v.combos': ['Combos', 'Attempt order: if a model is slow or fails, the next one is used.'],
      'v.agents': ['Agents', 'Set up your coding agents to use TurboRouter.'],
      'v.usage': ['Token usage', 'Input, output and total per model, from provider responses.'],
      'v.logs': ['Logs', 'Latest requests, with the provider that answered and the attempts.'],
      'v.settings': ['Settings', 'Fallback, logs and account security.'],
      'hdr.url': 'Base URL (OpenAI)', 'hdr.anthropic': 'Base URL (Anthropic)', 'hdr.keys': 'Your keys', 'hdr.newKey': 'Generate new key'
    }
  };
  const t = k => (T[lang] && T[lang][k]) || T.pt[k] || k;

  function applyLang() {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach(n => { n.placeholder = t(n.dataset.i18nPh); });
    document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
    const FILTER_KEY = { todos: 'all', gratuitos: 'free', trials: 'trial', pagos: 'paid', locais: 'local' };
    document.querySelectorAll('#filterSel option').forEach(o => { o.textContent = t('filter.' + FILTER_KEY[o.value]); });
    $('globalSearch').placeholder = t('search.ph');
    $('supportBtn').querySelector('span:last-child').textContent = t('support');
    $('sidePort').textContent = t('side.port');
    $('sideCopy').title = lang === 'en' ? 'Copy URL' : 'Copiar URL';
    document.querySelectorAll('[data-view]').forEach(b => {
      const n = b.querySelector('[data-i18n]'); if (n) n.textContent = t('nav.' + b.dataset.view);
    });
  }
  document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => {
    lang = b.dataset.lang; localStorage.setItem(LANG_KEY, lang); applyLang(); setView(view);
  });

  /* ===== Helpers ===== */
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  function toast(msg) { const x = $('toast'); x.textContent = msg; x.classList.add('show'); clearTimeout(x._h); x._h = setTimeout(() => x.classList.remove('show'), 2200); }
  async function api(path, opts = {}) {
    const r = await fetch(path, { ...opts, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}), ...(opts.headers || {}) },
      body: opts.body && typeof opts.body !== 'string' ? JSON.stringify(opts.body) : opts.body });
    const j = await r.json().catch(() => ({}));
    if (r.status === 401 && path !== '/api/login') { logout(true); throw new Error('sessão expirada'); }
    if (!r.ok) throw new Error(j.error || ('erro ' + r.status));
    return j;
  }
  const provById = Object.fromEntries(CAT.providers.map(p => [p.id, p]));
  const tabOf = p => p.category === 'paid' ? 'pagos' : p.category === 'local' ? 'locais' : p.category === 'trial' ? 'trials' : 'gratuitos';
  const badgeOf = p => p.category === 'paid' ? ['PAID', 'paid'] : p.category === 'local' ? ['LOCAL', 'local'] : p.category === 'trial' ? ['TRIAL', 'trial'] : ['FREE', 'free'];
  const isConnected = pid => !!(state && state.connections[pid]);
  const isEnabled = pid => isConnected(pid) && state.connections[pid].enabled;

  function hue(str) { let h = 0; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 360; return h; }
  function monogram(p) {
    const words = p.name.replace(/\(.*?\)/g, '').trim().split(/\s+/).filter(Boolean);
    const ini = ((words[0] || '?')[0] + (words.length > 1 ? words[1][0] : (words[0] || '?')[1] || '')).toUpperCase();
    const h = hue(p.id);
    const wrap = document.createElement('span');
    wrap.className = 'avatar';
    wrap.innerHTML = '<svg viewBox="0 0 32 32" width="36" height="36" aria-hidden="true"><rect x="0.5" y="0.5" width="31" height="31" rx="8" fill="hsl(' + h + ' 45% 18%)" stroke="hsl(' + h + ' 40% 30%)"/><text x="16" y="20.5" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="11.5" font-weight="600" fill="hsl(' + h + ' 75% 72%)">' + ini.replace(/[<>&]/g, '') + '</text></svg>';
    return wrap;
  }

  function domainOf(p) {
    try { return new URL(p.website || p.keyUrl || p.baseUrl).hostname.replace(/^www\./, ''); } catch (e) { return ''; }
  }
  // Ordem: logos/<id>.png (logo oficial), favicon do domínio, monograma.
  function logoFor(id, host, name) {
    if (!host) return monogram({ id, name });
    const img = document.createElement('img');
    img.className = 'avatar-img'; img.width = 36; img.height = 36; img.loading = 'lazy'; img.alt = '';
    img.src = 'logos/' + id + '.png';
    img.onerror = () => {
      if (img.dataset.step === '1') { img.replaceWith(monogram({ id, name })); return; }
      img.dataset.step = '1';
      img.src = 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(host) + '&sz=256';
    };
    return img;
  }
  function logoOf(p) {
    if (p.builtin) return monogram(p);
    return logoFor(p.id, domainOf(p), p.name);
  }

  function copyText(text, btn) {
    const done = () => {
      if (!btn) return;
      const prev = btn.innerHTML;
      btn.classList.add('ok');
      btn.innerHTML = icon('check') + (btn.dataset.label ? '<span>' + (lang === 'en' ? 'Copied' : 'Copiado') + '</span>' : '');
      setTimeout(() => { btn.classList.remove('ok'); btn.innerHTML = prev; }, 1500);
    };
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done)); }
    else fallbackCopy(text, done);
  }
  function fallbackCopy(text, cb) {
    const ta = el('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); cb(); } catch (e) { toast('Não foi possível copiar'); }
    ta.remove();
  }
  function copyBtn(text, title) {
    const b = el('button', 'icon-btn'); b.title = title || t('btn.copy'); b.innerHTML = icon('copy');
    b.onclick = e => { e.stopPropagation(); copyText(text, b); };
    return b;
  }
  function btn(label, cls, onClick, iconName) {
    const b = el('button', 'btn ' + (cls || ''));
    if (iconName) b.innerHTML = icon(iconName);
    b.appendChild(document.createTextNode(label));
    b.onclick = onClick;
    return b;
  }

  /* ===== Autenticação ===== */
  function showAuth() {
    $('auth').hidden = false; $('app').hidden = true;
    $('firstRun').hidden = localStorage.getItem('turborouter_seen') === '1';
    setTimeout(() => $('password').focus(), 30);
  }
  $('authForm').onsubmit = async e => {
    e.preventDefault(); $('authErr').textContent = '';
    try {
      const j = await api('/api/login', { method: 'POST', body: { password: $('password').value } });
      token = j.token; localStorage.setItem(TOKEN_KEY, token); localStorage.setItem('turborouter_seen', '1');
      $('password').value = '';
      await boot();
    } catch (err) { $('authErr').textContent = err.message; }
  };
  function logout(silent) {
    if (token && !silent) api('/api/logout', { method: 'POST' }).catch(() => {});
    token = ''; localStorage.removeItem(TOKEN_KEY); state = null;
    closeModal(); showAuth();
  }

  /* ===== Boot ===== */
  async function boot() {
    try { me = (await api('/api/me')).user; } catch (e) { showAuth(); return; }
    await refresh();
    $('auth').hidden = true; $('app').hidden = false;
    $('ver').textContent = 'v' + (CAT.version || '1.0.0') + ' · ' + location.host;
    $('sideUrl').textContent = BASE;
    $('supportBtn').href = GITHUB_URL;
    hydrate(document);
    applyLang();
    if (me.mustChangePassword) toast(lang === 'en' ? 'Change the default password in Settings.' : 'Troque a senha padrão em Configurações.');
    setView(view);
  }
  async function refresh() { state = await api('/api/state'); }

  /* ===== Navegação e cabeçalho ===== */
  document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => setView(b.dataset.view));
  $('globalSearch').addEventListener('input', e => { search = e.target.value; renderCurrent(); });
  $('filterSel').addEventListener('change', e => { tab = e.target.value; renderCurrent(); });
  $('sideCopy').onclick = e => copyText(BASE, e.currentTarget);
  $('sidePort').onclick = () => showPortModal();

  function renderCurrent() { setView(view, true); }
  function setView(v, keepTop) {
    view = v;
    document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('on', b.dataset.view === v));
    const titles = t('v.' + v);
    $('viewTitle').textContent = Array.isArray(titles) ? titles[0] : v;
    $('viewSub').textContent = Array.isArray(titles) ? titles[1] : '';
    $('filterSel').value = tab;
    if (!keepTop) $('topActions').innerHTML = '';
    else $('topActions').innerHTML = '';
    const c = $('content'); c.innerHTML = '';
    ({ endpoint: viewEndpoint, providers: viewProviders, combos: viewCombos, agents: viewAgents, usage: viewUsage, logs: viewLogs, settings: viewSettings })[v](c);
    hydrate(document);
  }

  /* ===== Endpoint & Chave ===== */
  function viewEndpoint(c) {
    const hero = el('div', 'panel');
    hero.appendChild(el('div', 'section-title', t('hdr.url')));
    const box = el('div', 'endpoint-hero');
    box.appendChild(el('code', null, BASE));
    const heroCopy = el('button', 'btn sm');
    heroCopy.dataset.label = '1';
    heroCopy.innerHTML = icon('copy') + '<span>' + t('btn.copy') + '</span>';
    heroCopy.onclick = () => copyText(BASE, heroCopy);
    box.appendChild(heroCopy);
    hero.appendChild(box);
    const alt = el('div', 'endpoint-alt');
    alt.appendChild(el('span', null, t('hdr.anthropic') + ': ' + ROOT));
    alt.appendChild(copyBtn(ROOT, t('btn.copy')));
    hero.appendChild(alt);
    hero.appendChild(btn(t('btn.port'), 'sm', () => showPortModal(), 'globe'));
    c.appendChild(hero);

    const k = el('div', 'panel');
    k.appendChild(el('h2', null, t('hdr.newKey')));
    k.appendChild(el('p', 'muted', 'A chave é mostrada uma única vez. Ela envia requisições para o combo escolhido.'));
    const fr = el('div', 'form-grid');
    const name = el('input'); name.placeholder = 'Nome (ex.: Cursor, Codex)';
    const sel = el('select');
    state.combos.forEach(x => { const o = el('option', null, x.name); o.value = x.id; sel.appendChild(o); });
    fr.appendChild(name); fr.appendChild(sel);
    k.appendChild(fr);
    const make = btn(t('btn.genKey'), 'primary', async () => {
      try {
        const r = await api('/api/keys', { method: 'POST', body: { name: name.value || 'Chave', comboId: sel.value } });
        await refresh();
        setView('endpoint');
        showOnceKey(r.token);
      } catch (e) { toast(e.message); }
    }, 'plus');
    make.disabled = !state.combos.length;
    if (!state.combos.length) k.appendChild(el('p', 'muted small', 'Crie um combo primeiro, na aba Combos.'));
    k.appendChild(make);
    c.appendChild(k);

    c.appendChild(el('div', 'section-title', t('hdr.keys')));
    if (!state.keys.length) c.appendChild(el('div', 'empty', 'Nenhuma chave criada.'));
    state.keys.forEach(key => {
      const combo = state.combos.find(x => x.id === key.comboId);
      const row = el('div', 'key-row');
      const l = el('div');
      l.appendChild(el('b', null, key.name));
      l.appendChild(el('div', 'muted small mono', key.prefix + '  ·  ' + (combo ? combo.name : 'combo removido')));
      row.appendChild(l);
      row.appendChild(btn(t('btn.revoke'), 'sm danger', async () => {
        if (!confirm('Revogar esta chave?')) return;
        await api('/api/keys/' + key.id, { method: 'DELETE' }); await refresh(); setView('endpoint'); toast('Chave revogada');
      }, 'trash'));
      c.appendChild(row);
    });
  }
  function showOnceKey(tk) {
    const box = el('div', 'modal');
    const head = el('div', 'modal-head');
    const h = el('div'); h.appendChild(el('h2', null, 'Chave criada')); h.appendChild(el('p', null, 'Copie agora. Ela não será exibida de novo.'));
    head.appendChild(h); head.appendChild(closeX());
    box.appendChild(head);
    const line = el('div', 'key-line');
    line.appendChild(el('span', 'mono', tk));
    line.appendChild(copyBtn(tk));
    box.appendChild(line);
    const acts = el('div', 'modal-actions');
    acts.appendChild(btn(t('btn.close'), '', closeModal));
    box.appendChild(acts);
    openModal(box);
  }

  /* ===== Provedores ===== */
  function providerCard(p) {
    const card = el('div', 'card clickable');
    const head = el('div', 'card-head');
    head.appendChild(logoOf(p));
    const txt = el('div', 'txt');
    txt.appendChild(el('h3', null, p.name));
    const conn = state.connections[p.id];
    txt.appendChild(el('div', 'sub', !conn ? '0 conexões' : (conn.enabled ? '1 chave ativa' : 'Desativada')));
    head.appendChild(txt);
    const [label, cls] = badgeOf(p);
    head.appendChild(el('span', 'badge ' + cls, label));
    card.appendChild(head);
    card.onclick = () => openProvider(p);
    return card;
  }
  function blockOf(title, items) {
    const wrap = el('section', 'block');
    const h = el('div', 'block-head');
    h.appendChild(el('h2', null, title));
    h.appendChild(el('span', 'block-count', String(items.length)));
    wrap.appendChild(h);
    const grid = el('div', 'grid');
    items.forEach(p => grid.appendChild(providerCard(p)));
    wrap.appendChild(grid);
    return wrap;
  }
  function viewProviders(c) {
    const q = search.trim().toLowerCase();
    const match = p => !q || (p.name + ' ' + (p.offer || '')).toLowerCase().includes(q);
    if (tab === 'todos' && !q) {
      const principais = PRINCIPAIS.map(id => provById[id]).filter(Boolean);
      const rest = CAT.providers.filter(p => !PRINCIPAIS.includes(p.id));
      const groups = [
        [t('block.main'), principais],
        [t('block.free'), rest.filter(p => tabOf(p) === 'gratuitos')],
        [t('block.trial'), rest.filter(p => tabOf(p) === 'trials')],
        [t('block.paid'), rest.filter(p => tabOf(p) === 'pagos')],
        [t('block.local'), rest.filter(p => tabOf(p) === 'locais')]
      ];
      groups.forEach(([title, items]) => { if (items.length) c.appendChild(blockOf(title, items)); });
      return;
    }
    const items = CAT.providers.filter(p => tab === 'todos' || tabOf(p) === tab).filter(match);
    if (!items.length) { c.appendChild(el('div', 'empty', 'Nenhum provedor encontrado.')); return; }
    const grid = el('div', 'grid');
    items.forEach(p => grid.appendChild(providerCard(p)));
    c.appendChild(grid);
  }

  function closeX() { const b = el('button', 'icon-btn'); b.innerHTML = icon('x'); b.title = t('btn.close'); b.onclick = closeModal; return b; }

  function openProvider(p) {
    const conn = state.connections[p.id] || {};
    const box = el('div', 'modal wide');
    const head = el('div', 'modal-head');
    const left = el('div', 'row');
    left.appendChild(logoOf(p));
    const names = el('div');
    names.appendChild(el('h2', null, p.name));
    names.appendChild(el('p', null, isConnected(p.id) ? (conn.enabled ? '1 chave ativa' : 'Desativada') : '0 conexões'));
    left.appendChild(names);
    head.appendChild(left);
    head.appendChild(closeX());
    box.appendChild(head);

    const links = el('div', 'links');
    if (p.keyUrl) { const a = el('a'); a.href = p.keyUrl; a.target = '_blank'; a.rel = 'noopener'; a.innerHTML = t('btn.getKey') + ' ' + icon('ext'); links.appendChild(a); }
    if (p.docsUrl) { const a = el('a'); a.href = p.docsUrl; a.target = '_blank'; a.rel = 'noopener'; a.innerHTML = 'Documentação ' + icon('ext'); links.appendChild(a); }
    if (links.childNodes.length) box.appendChild(links);
    if (p.offer) box.appendChild(el('p', 'muted small', p.offer));
    if (p.notes) box.appendChild(el('p', 'muted small', p.notes));

    if (p.compat === 'none') {
      box.appendChild(el('div', 'note', 'Este provedor usa uma API que não é compatível com chat OpenAI, então ainda não pode ser roteado.'));
      const acts = el('div', 'modal-actions'); acts.appendChild(btn(t('btn.close'), '', closeModal)); box.appendChild(acts);
      return openModal(box);
    }

    /* Conexões / Chaves */
    const s1 = el('div', 'modal-sec');
    s1.appendChild(el('h3', null, 'Conexões / Chaves'));
    if (isConnected(p.id) && conn.keyMask) {
      const kl = el('div', 'key-line');
      kl.appendChild(el('span', 'mono mask', conn.keyMask));
      kl.appendChild(el('span', 'pill ' + (conn.enabled ? 'on' : 'off'), conn.enabled ? 'Ativa' : 'Desativada'));
      s1.appendChild(kl);
    } else {
      s1.appendChild(el('p', 'muted small', 'Nenhuma chave salva para este provedor.'));
    }
    const seg = el('div', 'row spread');
    const rot = el('div', 'seg');
    const b1 = el('button', 'on', 'Prioridade'); b1.disabled = false;
    const b2 = el('button', '', 'Round Robin'); b2.disabled = true; b2.title = 'Em breve';
    rot.appendChild(b1); rot.appendChild(b2);
    seg.appendChild(el('span', 'muted small', 'Rotação de chaves'));
    seg.appendChild(rot);
    s1.appendChild(seg);

    const form = el('div', 'panel');
    form.hidden = isConnected(p.id);
    const key = el('input'); key.type = 'password'; key.placeholder = conn.keyMask ? 'Salva (' + conn.keyMask + '). Deixe vazio para manter.' : 'Cole sua chave de API';
    key.autocomplete = 'off';
    const base = el('input'); base.value = conn.base || p.baseUrl || ''; base.placeholder = p.baseUrl || 'https://…';
    const enRow = el('label', 'toggle-row');
    const enLab = el('div'); enLab.appendChild(el('div', null, 'Provedor ativo')); enLab.appendChild(el('div', 'desc', 'Aparece no seletor do chat quando ativo.'));
    const sw = el('label', 'switch'); const enIn = el('input'); enIn.type = 'checkbox'; enIn.checked = conn.enabled !== false || !isConnected(p.id);
    sw.appendChild(enIn); sw.appendChild(el('span'));
    enRow.appendChild(enLab); enRow.appendChild(sw);
    form.appendChild(el('div', 'field', 'Chave de API'));
    form.lastChild.appendChild(key);
    form.appendChild(el('div', 'field', 'URL base'));
    form.lastChild.appendChild(base);
    form.appendChild(enRow);
    s1.appendChild(form);

    const addKeyBtn = btn(t('btn.addKey'), 'sm', () => { form.hidden = !form.hidden; }, 'plus');
    const saveRow = el('div', 'modal-actions');
    const save = btn(t('btn.save'), 'primary', async () => {
      try {
        await api('/api/connections/' + encodeURIComponent(p.id), { method: 'PUT', body: { base: base.value, key: key.value, enabled: enIn.checked } });
        await refresh(); toast('Conexão salva'); openProvider(p);
      } catch (e) { toast(e.message); }
    });
    const hideForm = btn(t('btn.cancel'), '', () => { form.hidden = true; });
    saveRow.appendChild(hideForm); saveRow.appendChild(save);
    form.appendChild(saveRow);
    const addRow = el('div', 'row'); addRow.appendChild(addKeyBtn);
    s1.appendChild(addRow);
    box.appendChild(s1);

    /* Modelos disponíveis */
    const s2 = el('div', 'modal-sec');
    const h2 = el('div', 'row spread');
    h2.appendChild(el('h3', null, 'Modelos disponíveis'));
    const fetchM = btn(t('btn.fetch'), 'sm', async () => {
      try {
        if (!isConnected(p.id) || key.value) {
          await api('/api/connections/' + encodeURIComponent(p.id), { method: 'PUT', body: { base: base.value, key: key.value, enabled: enIn.checked } });
        }
        const r = await api('/api/connections/' + encodeURIComponent(p.id) + '/models', { method: 'POST' });
        await refresh(); toast(r.count + ' modelos encontrados'); openProvider(p);
      } catch (e) { toast(e.message); }
    }, 'refresh');
    h2.appendChild(fetchM);
    s2.appendChild(h2);

    const cur = state.connections[p.id] || {};
    const ids = [...new Set([...(p.freeModels || []).map(m => m.id), ...(cur.models || [])])];
    const disabled = new Set(cur.disabledModels || []);
    if (!ids.length) s2.appendChild(el('p', 'muted small', 'Nenhum modelo ainda. Salve a conexão e clique em Buscar modelos.'));
    const list = el('div', 'models');
    ids.forEach(id => {
      const off = disabled.has(id);
      const chip = el('span', 'model-chip' + (off ? ' off' : ''));
      chip.appendChild(el('span', null, id));
      const tg = el('button', 'toggle'); tg.title = off ? 'Ativar modelo' : 'Desativar modelo';
      tg.innerHTML = icon(off ? 'power' : 'check');
      tg.onclick = async () => {
        const next = new Set(((state.connections[p.id] || {}).disabledModels) || []);
        off ? next.delete(id) : next.add(id);
        try { await api('/api/connections/' + encodeURIComponent(p.id) + '/models', { method: 'PUT', body: { disabledModels: [...next] } }); await refresh(); openProvider(p); }
        catch (e) { toast(e.message); }
      };
      chip.appendChild(tg);
      const cp = copyBtn(id, 'Copiar nome do modelo'); cp.style.width = '22px'; cp.style.height = '22px';
      chip.appendChild(cp);
      list.appendChild(chip);
    });
    if (ids.length) s2.appendChild(list);
    box.appendChild(s2);

    const acts = el('div', 'modal-actions');
    if (isConnected(p.id)) {
      acts.appendChild(btn(t('btn.disconnect'), 'danger', async () => {
        if (!confirm('Remover a conexão com ' + p.name + '?')) return;
        await api('/api/connections/' + encodeURIComponent(p.id), { method: 'DELETE' });
        await refresh(); closeModal(); setView('providers'); toast('Desconectado');
      }, 'power'));
    }
    acts.appendChild(btn(t('btn.close'), '', closeModal));
    box.appendChild(acts);
    openModal(box);
  }

  /* ===== Combos ===== */
  function availableOptions() {
    const out = [];
    CAT.providers.forEach(p => {
      if (!isEnabled(p.id) || p.compat === 'none') return;
      const conn = state.connections[p.id];
      const dis = new Set(conn.disabledModels || []);
      const ids = [...new Set([...(p.freeModels || []).map(m => m.id), ...(conn.models || [])])].filter(id => !dis.has(id));
      ids.forEach(id => out.push({ provider: p.id, model: id, label: p.name + ' · ' + id }));
    });
    return out;
  }
  function viewCombos(c) {
    const q = search.trim().toLowerCase();
    const opts = availableOptions();
    $('topActions').appendChild(btn(t('btn.newCombo'), 'primary', () => comboEditor(null), 'plus'));
    const list = state.combos.filter(cb => !q || cb.name.toLowerCase().includes(q));
    if (!state.combos.length) c.appendChild(el('div', 'empty', 'Nenhum combo ainda. Um combo é uma ordem de modelos: se o primeiro demorar ou falhar, o roteador tenta o próximo.'));
    const grid = el('div', 'grid');
    list.forEach(cb => {
      const card = el('div', 'card');
      const head = el('div', 'card-head');
      const txt = el('div', 'txt');
      txt.appendChild(el('h3', null, cb.name));
      txt.appendChild(el('div', 'sub', cb.steps.length + (cb.steps.length === 1 ? ' passo' : ' passos') + ' · ' + (cb.timeoutMs ? (cb.timeoutMs / 1000) + 's' : 'tempo padrão')));
      head.appendChild(txt);
      card.appendChild(head);
      const steps = el('div', 'combo-steps');
      cb.steps.forEach((s, i) => {
        const row = el('span'); row.appendChild(el('i', null, String(i + 1)));
        row.appendChild(document.createTextNode(((provById[s.provider] || {}).name || s.provider) + ' · ' + s.model));
        steps.appendChild(row);
      });
      card.appendChild(steps);
      const row = el('div', 'row');
      row.appendChild(btn(t('btn.edit'), 'sm', () => comboEditor(cb), 'edit'));
      row.appendChild(btn(t('btn.delete'), 'sm danger', async () => {
        if (!confirm('Apagar o combo "' + cb.name + '"?')) return;
        await api('/api/combos/' + cb.id, { method: 'DELETE' }); await refresh(); setView('combos'); toast('Combo apagado');
      }, 'trash'));
      card.appendChild(row);
      grid.appendChild(card);
    });
    c.appendChild(grid);
    if (!opts.length) c.appendChild(el('p', 'muted small', 'Conecte um provedor (aba Provedores) e busque os modelos para montar um combo.'));
  }
  function comboEditor(cb) {
    const opts = availableOptions();
    const steps = cb ? cb.steps.map(s => ({ ...s })) : [];
    const box = el('div', 'modal wide');
    const head = el('div', 'modal-head');
    const h = el('div'); h.appendChild(el('h2', null, cb ? 'Editar combo' : 'Novo combo')); h.appendChild(el('p', null, 'Ordem de tentativa, de cima para baixo.'));
    head.appendChild(h); head.appendChild(closeX()); box.appendChild(head);
    const name = el('input'); name.placeholder = 'Nome (ex.: rapido-e-barato)'; name.value = cb ? cb.name : '';
    box.appendChild(el('div', 'field', 'Nome')); box.lastChild.appendChild(name);
    box.appendChild(el('div', 'section-title', 'Passos'));
    const stepsBox = el('div', 'steps'); box.appendChild(stepsBox);
    const addRow = el('div', 'add-row');
    const sel = el('select');
    if (!opts.length) sel.appendChild(el('option', null, 'Nenhum modelo disponível'));
    opts.forEach((o, i) => { const op = el('option', null, o.label); op.value = i; sel.appendChild(op); });
    const addBtn = btn(t('btn.add'), '', () => { const o = opts[+sel.value]; if (o) { steps.push({ provider: o.provider, model: o.model }); draw(); } }, 'plus');
    addBtn.disabled = !opts.length;
    addRow.appendChild(sel); addRow.appendChild(addBtn); box.appendChild(addRow);
    box.appendChild(el('p', 'muted small', 'O tempo limite por provedor vem de Configurações (padrão 5 s).'));

    function draw() {
      stepsBox.innerHTML = '';
      if (!steps.length) stepsBox.appendChild(el('p', 'muted small', 'Nenhum passo ainda.'));
      steps.forEach((s, i) => {
        const r = el('div', 'step');
        r.appendChild(el('div', 'idx', String(i + 1)));
        const tx = el('div', 'txt'); tx.appendChild(el('b', null, s.model)); tx.appendChild(el('span', null, (provById[s.provider] || {}).name || s.provider)); r.appendChild(tx);
        const up = el('button', 'icon-btn'); up.innerHTML = icon('up'); up.title = 'Subir';
        up.onclick = () => { if (i > 0) { [steps[i - 1], steps[i]] = [steps[i], steps[i - 1]]; draw(); } };
        const dn = el('button', 'icon-btn'); dn.innerHTML = icon('down'); dn.title = 'Descer';
        dn.onclick = () => { if (i < steps.length - 1) { [steps[i + 1], steps[i]] = [steps[i], steps[i + 1]]; draw(); } };
        const rm = el('button', 'icon-btn'); rm.innerHTML = icon('x'); rm.title = 'Remover';
        rm.onclick = () => { steps.splice(i, 1); draw(); };
        r.appendChild(up); r.appendChild(dn); r.appendChild(rm);
        stepsBox.appendChild(r);
      });
    }
    draw();
    const acts = el('div', 'modal-actions');
    acts.appendChild(btn(t('btn.cancel'), '', closeModal));
    acts.appendChild(btn(t('btn.save'), 'primary', async () => {
      try {
        const body = { name: name.value, steps };
        if (cb) await api('/api/combos/' + cb.id, { method: 'PUT', body });
        else await api('/api/combos', { method: 'POST', body });
        await refresh(); closeModal(); setView('combos'); toast('Combo salvo');
      } catch (e) { toast(e.message); }
    }));
    box.appendChild(acts);
    openModal(box);
  }

  /* ===== Agentes ===== */
  const AGENTS = [
    { name: 'Claude Code', how: 'Usa o formato Anthropic (/v1/messages). Requer endpoint Anthropic no TurboRouter.', code: 'export ANTHROPIC_BASE_URL={ROOT}\nexport ANTHROPIC_AUTH_TOKEN={KEY}' },
    { name: 'Codex CLI', how: 'Aponte o Codex para o endpoint OpenAI-compatível.', code: 'export OPENAI_BASE_URL={BASE}\nexport OPENAI_API_KEY={KEY}' },
    { name: 'DeepSeek', how: 'Configure como provedor OpenAI-compatível personalizado.', code: 'base_url = {BASE}\napi_key  = {KEY}' },
    { name: 'Harness', how: 'Configure como provedor OpenAI-compatível personalizado.', code: 'base_url = {BASE}\napi_key  = {KEY}' },
    { name: 'Qoder', how: 'Adicione um provedor OpenAI-compatível personalizado.', code: 'Base URL: {BASE}\nAPI Key:  {KEY}' },
    { name: 'Cursor', how: 'Settings → Models → Override OpenAI Base URL.', code: 'Override OpenAI Base URL: {BASE}\nOpenAI API Key:          {KEY}' },
    { name: 'Antigravity', how: 'Adicione um provedor OpenAI-compatível personalizado.', code: 'Base URL: {BASE}\nAPI Key:  {KEY}' },
    { name: 'OpenClaw', how: 'Configure como provedor OpenAI-compatível.', code: 'baseUrl: {BASE}\napiKey:  {KEY}' },
    { name: 'Cline / Roo Code', how: 'Escolha "OpenAI Compatible" como provedor.', code: 'Base URL: {BASE}\nAPI Key:  {KEY}' },
    { name: 'Kilo Code', how: 'Escolha "OpenAI Compatible" como provedor.', code: 'Base URL: {BASE}\nAPI Key:  {KEY}' },
    { name: 'Aider', how: 'Use as variáveis do OpenAI.', code: 'export OPENAI_API_BASE={BASE}\nexport OPENAI_API_KEY={KEY}\naider --model openai/{COMBO}' },
    { name: 'OpenCode', how: 'Adicione um provedor OpenAI-compatível no config.', code: 'baseURL: {BASE}\napiKey: {KEY}' },
    { name: 'Gemini CLI / Windsurf / Continue', how: 'Use o provedor OpenAI-compatível do app.', code: 'Base URL: {BASE}\nAPI Key:  {KEY}' }
  ];
  const AGENT_DOMAINS = {
    'Claude Code': 'anthropic.com', 'Codex CLI': 'openai.com', 'DeepSeek': 'deepseek.com', 'Qoder': 'qoder.com',
    'Cursor': 'cursor.com', 'Antigravity': 'antigravity.google', 'Cline / Roo Code': 'cline.bot', 'Kilo Code': 'kilo.ai',
    'Aider': 'aider.chat', 'OpenCode': 'opencode.ai', 'Gemini CLI / Windsurf / Continue': 'windsurf.com'
  };
  function viewAgents(c) {
    c.appendChild(el('div', 'note', 'Substitua {KEY} pela chave criada em Endpoint & Chave e {COMBO} pelo nome do combo. Agentes que exigem o formato Anthropic nativo dependem do endpoint /v1/messages.'));
    const grid = el('div', 'agents');
    AGENTS.forEach(a => {
      const text = a.code.replace(/\{ROOT\}/g, ROOT).replace(/\{BASE\}/g, BASE).replace(/\{KEY\}/g, 'sk-tr-…').replace(/\{COMBO\}/g, 'seu-combo');
      const card = el('div', 'agent');
      const head = el('div', 'agent-head');
      head.appendChild(logoFor('agent-' + a.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), AGENT_DOMAINS[a.name] || '', a.name));
      head.appendChild(el('h3', null, a.name));
      card.appendChild(head);
      card.appendChild(el('p', null, a.how));
      const block = el('div', 'code-block');
      block.appendChild(el('div', 'code', text));
      const cp = copyBtn(text, 'Copiar'); cp.classList.add('copy');
      block.appendChild(cp);
      card.appendChild(block);
      grid.appendChild(card);
    });
    c.appendChild(grid);
  }

  /* ===== Tokens ===== */
  async function viewUsage(c) {
    const box = el('div');
    c.appendChild(box);
    box.appendChild(el('p', 'muted', 'Carregando…'));
    try {
      const { rows, totals } = await api('/api/usage');
      box.innerHTML = '';
      const cards = el('div', 'usage-cards');
      [[totals.total, 'Total de tokens'], [totals.prompt, 'Entrada'], [totals.completion, 'Saída'], [totals.requests, 'Requisições']].forEach(([n, l]) => {
        const k = el('div', 'stat-card'); k.appendChild(el('b', null, Number(n).toLocaleString('pt-BR'))); k.appendChild(el('span', null, l)); cards.appendChild(k);
      });
      box.appendChild(cards);
      const bar = el('div', 'row spread'); bar.style.marginBottom = '10px';
      bar.appendChild(el('span', 'muted small', rows.length ? rows.length + ' modelo(s) usado(s)' : 'Nenhum uso registrado ainda.'));
      bar.appendChild(btn('Zerar contagem', 'sm danger', async () => {
        if (!confirm('Zerar a contagem de tokens de todos os modelos?')) return;
        await api('/api/usage', { method: 'DELETE' }); toast('Contagem zerada'); setView('usage');
      }, 'trash'));
      box.appendChild(bar);
      if (!rows.length) return;
      const max = Math.max(...rows.map(r => r.total), 1);
      const wrap = el('div', 'table-wrap');
      const tb = el('table');
      const h = el('tr'); ['Modelo', 'Provedor', 'Req.', 'Entrada', 'Saída', 'Total', 'Uso'].forEach(x => h.appendChild(el('th', null, x))); tb.appendChild(h);
      rows.forEach(r => {
        const tr = el('tr');
        const m = el('td', 'mono', r.model); if (r.estimated) m.appendChild(el('span', 'est', ' estimado')); tr.appendChild(m);
        tr.appendChild(el('td', null, (provById[r.provider] || {}).name || r.provider));
        tr.appendChild(el('td', 'mono', String(r.requests)));
        tr.appendChild(el('td', 'mono', r.prompt.toLocaleString('pt-BR')));
        tr.appendChild(el('td', 'mono', r.completion.toLocaleString('pt-BR')));
        tr.appendChild(el('td', 'mono', r.total.toLocaleString('pt-BR')));
        const td = el('td'); const track = el('div', 'bar'); const fill = el('span'); fill.style.width = (r.total / max * 100).toFixed(1) + '%'; track.appendChild(fill); td.appendChild(track);
        tr.appendChild(td);
        tb.appendChild(tr);
      });
      wrap.appendChild(tb); box.appendChild(wrap);
    } catch (e) { box.textContent = e.message; }
  }

  /* ===== Logs ===== */
  async function viewLogs(c) {
    const box = el('div', 'table-wrap'); c.appendChild(box);
    box.appendChild(el('p', 'muted', 'Carregando…'));
    try {
      const { logs } = await api('/api/logs');
      box.innerHTML = '';
      if (!logs.length) { box.appendChild(el('div', 'empty', 'Nenhuma requisição ainda.')); return; }
      const tb = el('table');
      const h = el('tr'); ['Quando', 'Combo', 'Resultado', 'Tempo', 'Tentativas'].forEach(x => h.appendChild(el('th', null, x))); tb.appendChild(h);
      logs.forEach(l => {
        const r = el('tr');
        r.appendChild(el('td', 'mono', new Date(l.at).toLocaleString('pt-BR')));
        r.appendChild(el('td', null, l.combo));
        r.appendChild(l.winner ? el('td', 'ok', (((provById[l.winner.provider] || {}).name) || l.winner.provider) + ' · ' + l.winner.model) : el('td', 'bad', 'Falhou'));
        r.appendChild(el('td', 'mono', (l.ms / 1000).toFixed(2) + 's'));
        r.appendChild(el('td', 'muted small', (l.attempts || []).map(a => (a.model || '?') + ': ' + (a.error || 'ok')).join(' · ') || '—'));
        tb.appendChild(r);
      });
      box.appendChild(tb);
    } catch (e) { box.textContent = e.message; }
  }

  /* ===== Configurações ===== */
  function viewSettings(c) {
    const s = state.settings || { timeoutMs: 5000, maxAttempts: 0, detailedLogs: true };
    const grid = el('div', 'settings-grid');

    const fb = el('div', 'panel');
    fb.appendChild(el('h2', null, 'Fallback'));
    fb.appendChild(el('p', null, 'Como o roteador troca de provedor quando algum falha ou demora.'));

    const toRow = el('div', 'field-row');
    const tl = el('div'); tl.appendChild(el('div', 'lbl', 'Timeout de fallback')); tl.appendChild(el('div', 'desc', 'Tempo máximo sem resposta antes de tentar o próximo passo.'));
    const to = el('input', 'num'); to.type = 'number'; to.min = 1; to.max = 60; to.step = 1; to.value = Math.round(s.timeoutMs / 1000);
    toRow.appendChild(tl);
    const toWrap = el('div', 'row'); toWrap.appendChild(to); toWrap.appendChild(el('span', 'muted small', 'segundos'));
    toRow.appendChild(toWrap);
    fb.appendChild(toRow);

    const mRow = el('div', 'field-row');
    const ml = el('div'); ml.appendChild(el('div', 'lbl', 'Máximo de tentativas')); ml.appendChild(el('div', 'desc', '0 usa todos os passos do combo.'));
    const mx = el('input', 'num'); mx.type = 'number'; mx.min = 0; mx.max = 50; mx.step = 1; mx.value = s.maxAttempts;
    mRow.appendChild(ml); mRow.appendChild(mx);
    fb.appendChild(mRow);

    const dRow = el('div', 'field-row');
    const dl = el('div'); dl.appendChild(el('div', 'lbl', 'Logs detalhados')); dl.appendChild(el('div', 'desc', 'Registra cada tentativa na aba Logs.'));
    const sw = el('label', 'switch'); const det = el('input'); det.type = 'checkbox'; det.checked = !!s.detailedLogs;
    sw.appendChild(det); sw.appendChild(el('span'));
    dRow.appendChild(dl); dRow.appendChild(sw);
    fb.appendChild(dRow);

    const acts = el('div', 'modal-actions'); acts.style.justifyContent = 'flex-start'; acts.style.paddingTop = '12px';
    acts.appendChild(btn(t('btn.save'), 'primary', async () => {
      try {
        const body = { timeoutMs: Math.round(Number(to.value) * 1000), maxAttempts: parseInt(mx.value, 10) || 0, detailedLogs: det.checked };
        const saved = await api('/api/settings', { method: 'PUT', body });
        state.settings = saved; toast('Configurações salvas');
      } catch (e) { toast(e.message); }
    }));
    fb.appendChild(acts);
    grid.appendChild(fb);

    const acc = el('div', 'panel');
    acc.appendChild(el('h2', null, 'Senha de acesso'));
    acc.appendChild(el('p', null, 'Conta local protegida por senha.'));
    const cur = el('input'); cur.type = 'password'; cur.placeholder = 'Senha atual'; cur.autocomplete = 'current-password';
    const nw = el('input'); nw.type = 'password'; nw.placeholder = 'Nova senha (mínimo 8)'; nw.autocomplete = 'new-password';
    acc.appendChild(el('div', 'field', 'Senha atual')); acc.lastChild.appendChild(cur);
    acc.appendChild(el('div', 'field', 'Nova senha')); acc.lastChild.appendChild(nw);
    const accActs = el('div', 'modal-actions'); accActs.style.justifyContent = 'flex-start'; accActs.style.paddingTop = '12px';
    accActs.appendChild(btn(t('btn.update'), 'primary', async () => {
      try { await api('/api/password', { method: 'POST', body: { current: cur.value, next: nw.value } }); toast('Senha atualizada'); cur.value = ''; nw.value = ''; me.mustChangePassword = false; }
      catch (e) { toast(e.message); }
    }));
    acc.appendChild(accActs);
    acc.appendChild(el('div', 'section-title', 'Sessão'));
    acc.appendChild(btn(t('btn.logout'), 'danger', () => logout(), 'logout'));
    grid.appendChild(acc);

    c.appendChild(grid);
  }

  /* ===== Porta e host ===== */
  function showPortModal() {
    const curPort = location.port || String(DEFAULT_PORT);
    const host = location.hostname || '127.0.0.1';
    const box = el('div', 'modal');
    const head = el('div', 'modal-head');
    const h = el('div'); h.appendChild(el('h2', null, 'Porta e host')); h.appendChild(el('p', null, 'A porta é definida na inicialização do servidor.'));
    head.appendChild(h); head.appendChild(closeX()); box.appendChild(head);

    const rowUrl = (label, val) => {
      const r = el('div', 'key-line');
      const l = el('div'); l.appendChild(el('div', 'muted small', label)); l.appendChild(el('code', 'mono', val)); r.appendChild(l);
      r.appendChild(copyBtn(val)); return r;
    };
    box.appendChild(rowUrl('OpenAI', 'http://' + host + ':' + curPort + '/v1'));
    box.appendChild(rowUrl('Anthropic', 'http://' + host + ':' + curPort));

    box.appendChild(el('div', 'section-title', 'Alterar porta'));
    const pIn = el('input'); pIn.type = 'number'; pIn.min = 1024; pIn.max = 65535; pIn.value = curPort;
    box.appendChild(el('div', 'field', 'Nova porta')); box.lastChild.appendChild(pIn);
    const cmdWin = el('div', 'code'); const cmdNix = el('div', 'code');
    const upd = () => {
      const p = pIn.value || String(DEFAULT_PORT);
      cmdWin.textContent = 'set PORT=' + p + ' && npm start';
      cmdNix.textContent = 'PORT=' + p + ' npm start';
    };
    pIn.oninput = upd; upd();
    box.appendChild(el('div', 'muted small', 'Windows (cmd)')); box.appendChild(cmdWin);
    box.appendChild(el('div', 'muted small', 'macOS / Linux')); box.appendChild(cmdNix);
    box.appendChild(el('p', 'muted small', 'Pare o servidor (Ctrl + C) e rode um dos comandos acima. Depois abra o novo endereço.'));
    const acts = el('div', 'modal-actions'); acts.appendChild(btn(t('btn.close'), '', closeModal));
    box.appendChild(acts);
    openModal(box);
  }

  /* ===== Modal ===== */
  function openModal(node) { $('modalBox').innerHTML = ''; $('modalBox').appendChild(node); $('modal').hidden = false; hydrate(node); }
  function closeModal() { $('modal').hidden = true; $('modalBox').innerHTML = ''; }
  $('modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  applyLang();
  hydrate(document);
  boot();
})();
