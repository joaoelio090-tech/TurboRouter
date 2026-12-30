(function () {
  'use strict';

  const CAT = window.TURBO_CATALOG;
  const $ = id => document.getElementById(id);
  const TOKEN_KEY = 'turborouter_token';
  let token = localStorage.getItem(TOKEN_KEY) || '';
  let state = null;          // resposta de /api/state
  let me = null;
  let view = 'endpoint';
  let tab = 'pagos';         // aba de provedores
  let search = '';
  const ENDPOINT = location.origin + '/v1';

  /* ===== helpers ===== */
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200); }
  async function api(path, opts = {}) {
    const r = await fetch(path, { ...opts, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}), ...(opts.headers || {}) },
      body: opts.body && typeof opts.body !== 'string' ? JSON.stringify(opts.body) : opts.body });
    const j = await r.json().catch(() => ({}));
    if (r.status === 401 && path !== '/api/login') { logout(true); throw new Error('sessão expirada'); }
    if (!r.ok) throw new Error(j.error || ('erro ' + r.status));
    return j;
  }
  const provById = Object.fromEntries(CAT.providers.map(p => [p.id, p]));
  const catLabel = { paid: 'Pago', recurring: 'Gratuito', renewable: 'Gratuito', keyless: 'Sem chave', trial: 'Trial', local: 'Local' };
  const tabOf = p => p.category === 'paid' ? 'pagos' : p.category === 'local' ? 'locais' : 'gratuitos';
  const isConnected = pid => !!(state && state.connections[pid]);
  const isEnabled = pid => isConnected(pid) && state.connections[pid].enabled;

  /* ===== auth ===== */
  function showAuth() {
    $('auth').hidden = false; $('app').hidden = true;
    $('firstRun').hidden = !(me === null && localStorage.getItem('turborouter_seen') !== '1');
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

  /* ===== boot ===== */
  async function boot() {
    try { me = (await api('/api/me')).user; } catch (e) { showAuth(); return; }
    await refresh();
    $('auth').hidden = true; $('app').hidden = false;
    $('ver').textContent = 'v' + (CAT.version || '1.0.0') + ' · catálogo ' + (CAT.updatedAt || '');
    $('endpointPill').textContent = ENDPOINT;
    if (me.mustChangePassword) toast('Troque a senha padrão em Configurações.');
    setView(view);
  }
  async function refresh() { state = await api('/api/state'); }

  /* ===== navegação ===== */
  document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => setView(b.dataset.view));
  const TITLES = { endpoint: 'Endpoint & Chave', providers: 'Provedores', combos: 'Combos', agents: 'Agentes', logs: 'Logs', settings: 'Configurações' };
  function setView(v) {
    view = v;
    document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('on', b.dataset.view === v));
    $('viewTitle').textContent = TITLES[v];
    $('topActions').innerHTML = '';
    const c = $('content'); c.innerHTML = '';
    ({ endpoint: viewEndpoint, providers: viewProviders, combos: viewCombos, agents: viewAgents, logs: viewLogs, settings: viewSettings })[v](c);
  }

  /* ===== Endpoint & Chave ===== */
  function viewEndpoint(c) {
    const p = el('div', 'panel');
    p.appendChild(el('h2', null, 'Endpoint OpenAI-compatível'));
    p.appendChild(el('p', 'muted small', 'Use este endereço como base URL em qualquer app que aceite OpenAI. As requisições passam pelo combo associado à chave.'));
    p.appendChild(el('div', 'code', ENDPOINT));
    c.appendChild(p);

    const k = el('div', 'panel');
    k.appendChild(el('h2', null, 'Criar chave de API'));
    const combos = state.combos;
    if (!combos.length) { k.appendChild(el('p', 'muted', 'Crie um combo primeiro (aba Combos).')); }
    const fr = el('div', 'form-grid');
    const name = el('input'); name.placeholder = 'Nome da chave (ex.: Cursor, Claude Code)';
    const sel = el('select'); combos.forEach(x => { const o = el('option', null, x.name); o.value = x.id; sel.appendChild(o); });
    fr.appendChild(name); fr.appendChild(sel);
    k.appendChild(fr);
    const make = el('button', 'btn primary', 'Gerar chave'); make.disabled = !combos.length;
    make.onclick = async () => {
      try {
        const r = await api('/api/keys', { method: 'POST', body: { name: name.value || 'Chave', comboId: sel.value } });
        await refresh();
        setView('endpoint');
        showOnceKey(r.token);
      } catch (e) { toast(e.message); }
    };
    k.appendChild(make);
    c.appendChild(k);

    const list = el('div', 'section');
    list.appendChild(el('h2', null, 'Suas chaves'));
    if (!state.keys.length) list.appendChild(el('p', 'muted', 'Nenhuma chave criada.'));
    state.keys.forEach(key => {
      const combo = state.combos.find(x => x.id === key.comboId);
      const row = el('div', 'panel');
      row.style.display = 'flex'; row.style.justifyContent = 'space-between'; row.style.alignItems = 'center'; row.style.gap = '12px';
      const l = el('div');
      l.appendChild(el('b', null, key.name));
      l.appendChild(el('div', 'muted small', key.prefix + ' · combo: ' + (combo ? combo.name : 'removido')));
      row.appendChild(l);
      const d = el('button', 'btn danger sm', 'Revogar');
      d.onclick = async () => { if (!confirm('Revogar esta chave?')) return; await api('/api/keys/' + key.id, { method: 'DELETE' }); await refresh(); setView('endpoint'); toast('Chave revogada'); };
      row.appendChild(d);
      list.appendChild(row);
    });
    c.appendChild(list);
  }
  function showOnceKey(token) {
    const box = el('div', 'modal');
    box.appendChild(el('h2', null, 'Chave criada'));
    box.appendChild(el('div', 'key-once'));
    box.lastChild.appendChild(el('div', 'small', 'Copie agora. Por segurança ela não será mostrada de novo.'));
    box.lastChild.appendChild(el('div', 'code', token));
    const cp = el('button', 'btn primary', 'Copiar chave');
    cp.onclick = () => { navigator.clipboard.writeText(token).then(() => toast('Copiada')); };
    const ok = el('button', 'btn', 'Fechar'); ok.onclick = closeModal;
    box.appendChild(el('div', 'modal-actions')); box.lastChild.appendChild(cp); box.lastChild.appendChild(ok);
    openModal(box);
  }

  /* ===== Provedores ===== */
  function viewProviders(c) {
    const counts = { pagos: 0, gratuitos: 0, locais: 0 };
    CAT.providers.forEach(p => counts[tabOf(p)]++);
    const tabs = el('div', 'tabs');
    [['pagos', 'Pagos'], ['gratuitos', 'Gratuitos'], ['locais', 'Locais'], ['todos', 'Todos']].forEach(([k, t]) => {
      const b = el('button', 'tab' + (tab === k ? ' on' : ''), t);
      const n = el('span', 'n', String(k === 'todos' ? CAT.providers.length : counts[k]));
      b.appendChild(n);
      b.onclick = () => { tab = k; setView('providers'); };
      tabs.appendChild(b);
    });
    c.appendChild(tabs);
    const s = el('input', 'search'); s.placeholder = 'Buscar provedor…'; s.value = search;
    s.oninput = () => { search = s.value; draw(); };
    c.appendChild(s);
    const grid = el('div', 'grid'); c.appendChild(grid);
    function draw() {
      grid.innerHTML = '';
      const q = search.trim().toLowerCase();
      CAT.providers
        .filter(p => tab === 'todos' || tabOf(p) === tab)
        .filter(p => !q || (p.name + ' ' + (p.offer || '')).toLowerCase().includes(q))
        .forEach(p => {
          const card = el('div', 'card clickable');
          card.appendChild(el('h3', null, p.name));
          card.appendChild(el('div', 'desc', p.offer ? p.offer.slice(0, 120) + (p.offer.length > 120 ? '…' : '') : 'Sem detalhes de oferta.'));
          const row = el('div', 'row');
          const tags = el('div');
          tags.style.display = 'flex'; tags.style.gap = '6px'; tags.style.flexWrap = 'wrap';
          tags.appendChild(el('span', 'pill ' + (p.category === 'paid' ? 'paid' : p.category === 'local' ? 'local' : p.category === 'trial' ? 'trial' : 'free'), catLabel[p.category] || p.category));
          if (p.compat === 'none') tags.appendChild(el('span', 'pill warn', 'não roteável'));
          if (p.compat === 'partial') tags.appendChild(el('span', 'pill', 'compat. parcial'));
          row.appendChild(tags);
          const st = isConnected(p.id) ? (isEnabled(p.id) ? 'on' : 'off') : 'off';
          row.appendChild(el('span', 'pill ' + st, isConnected(p.id) ? (isEnabled(p.id) ? 'Conectado' : 'Desativado') : 'Não conectado'));
          card.appendChild(row);
          card.onclick = () => openProvider(p);
          grid.appendChild(card);
        });
      if (!grid.childNodes.length) grid.appendChild(el('p', 'muted', 'Nenhum provedor encontrado.'));
    }
    draw();
  }

  function openProvider(p) {
    const conn = state.connections[p.id] || {};
    const box = el('div', 'modal');
    box.appendChild(el('h2', null, p.name));
    if (p.offer) box.appendChild(el('p', 'muted small', p.offer));
    if (p.notes) box.appendChild(el('p', 'muted small', p.notes));
    const links = el('div', 'small');
    links.style.display = 'flex'; links.style.gap = '12px';
    if (p.keyUrl) { const a = el('a', null, 'Pegar chave'); a.href = p.keyUrl; a.target = '_blank'; a.rel = 'noopener'; a.style.color = 'var(--accent)'; links.appendChild(a); }
    if (p.docsUrl) { const a = el('a', null, 'Documentação'); a.href = p.docsUrl; a.target = '_blank'; a.rel = 'noopener'; a.style.color = 'var(--accent)'; links.appendChild(a); }
    box.appendChild(links);

    if (p.compat === 'none') {
      box.appendChild(el('div', 'hint-box', 'Este provedor usa uma API que não é compatível com chat OpenAI, então ainda não pode ser roteado.'));
      const ok = el('button', 'btn', 'Fechar'); ok.onclick = closeModal;
      box.appendChild(el('div', 'modal-actions')); box.lastChild.appendChild(ok);
      return openModal(box);
    }

    const lab1 = el('label', null, 'Chave de API');
    const key = el('input'); key.type = 'password'; key.placeholder = conn.keyMask ? 'Salva (' + conn.keyMask + '). Deixe vazio para manter.' : 'Cole sua chave';
    lab1.appendChild(key); box.appendChild(lab1);
    const lab2 = el('label', null, 'URL base');
    const base = el('input'); base.value = conn.base || p.baseUrl || ''; base.placeholder = p.baseUrl || 'https://…';
    lab2.appendChild(base); box.appendChild(lab2);
    const en = el('label', null, 'Ativo');
    const enIn = el('input'); enIn.type = 'checkbox'; enIn.checked = conn.enabled !== false || !isConnected(p.id); enIn.style.width = 'auto';
    en.appendChild(enIn); box.appendChild(en);

    const modelsBox = el('div');
    box.appendChild(modelsBox);
    const modelsList = () => {
      modelsBox.innerHTML = '';
      const ids = [...new Set([...(p.freeModels || []).map(m => m.id), ...((state.connections[p.id] || {}).models || [])])];
      if (!ids.length) { modelsBox.appendChild(el('p', 'muted small', 'Nenhum modelo ainda. Clique em "Buscar modelos" depois de salvar.')); return; }
      modelsBox.appendChild(el('div', 'small muted', 'Modelos (' + ids.length + ') — desmarque os que não quer usar'));
      const list = el('div', 'mlist');
      const disabled = new Set(((state.connections[p.id] || {}).disabledModels) || []);
      ids.forEach(id => {
        const l = el('label'); const cb = el('input'); cb.type = 'checkbox'; cb.checked = !disabled.has(id);
        cb.onchange = async () => {
          const cur = new Set(((state.connections[p.id] || {}).disabledModels) || []);
          cb.checked ? cur.delete(id) : cur.add(id);
          try { await api('/api/connections/' + encodeURIComponent(p.id) + '/models', { method: 'PUT', body: { disabledModels: [...cur] } }); await refresh(); }
          catch (e) { toast(e.message); }
        };
        l.appendChild(cb); l.appendChild(el('span', null, id)); list.appendChild(l);
      });
      modelsBox.appendChild(list);
    };
    modelsList();

    const acts = el('div', 'modal-actions');
    const save = el('button', 'btn primary', 'Salvar conexão');
    save.onclick = async () => {
      try {
        await api('/api/connections/' + encodeURIComponent(p.id), { method: 'PUT', body: { base: base.value, key: key.value, enabled: enIn.checked } });
        await refresh(); toast('Conexão salva'); openProvider(p);
      } catch (e) { toast(e.message); }
    };
    const fetchM = el('button', 'btn', 'Buscar modelos');
    fetchM.onclick = async () => {
      try {
        if (isConnected(p.id) === false) { await api('/api/connections/' + encodeURIComponent(p.id), { method: 'PUT', body: { base: base.value, key: key.value, enabled: enIn.checked } }); }
        else if (key.value) { await api('/api/connections/' + encodeURIComponent(p.id), { method: 'PUT', body: { base: base.value, key: key.value, enabled: enIn.checked } }); }
        const r = await api('/api/connections/' + encodeURIComponent(p.id) + '/models', { method: 'POST' });
        await refresh(); toast(r.count + ' modelos encontrados'); openProvider(p);
      } catch (e) { toast(e.message); }
    };
    const del = el('button', 'btn danger', 'Desconectar');
    del.disabled = !isConnected(p.id);
    del.onclick = async () => { if (!confirm('Remover a conexão com ' + p.name + '?')) return; await api('/api/connections/' + encodeURIComponent(p.id), { method: 'DELETE' }); await refresh(); closeModal(); setView('providers'); toast('Desconectado'); };
    const close = el('button', 'btn', 'Fechar'); close.onclick = closeModal;
    acts.appendChild(del); acts.appendChild(fetchM); acts.appendChild(save); acts.appendChild(close);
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
    const opts = availableOptions();
    const b = el('button', 'btn primary', '＋ Novo combo');
    b.onclick = () => comboEditor(null);
    $('topActions').appendChild(b);

    if (!state.combos.length) {
      c.appendChild(el('div', 'panel', 'Nenhum combo ainda. Um combo é uma ordem de modelos: se o 1º demorar ou falhar, o roteador tenta o 2º, e assim por diante.'));
    }
    const grid = el('div', 'grid');
    state.combos.forEach(cb => {
      const card = el('div', 'card');
      card.appendChild(el('h3', null, cb.name));
      const steps = el('div', 'combo-steps');
      cb.steps.forEach((s, i) => steps.appendChild(el('span', null, (i + 1) + '. ' + ((provById[s.provider] || {}).name || s.provider) + ' · ' + s.model)));
      card.appendChild(steps);
      card.appendChild(el('div', 'combo-meta', 'Timeout por provedor: ' + (cb.timeoutMs / 1000) + 's'));
      const row = el('div', 'row');
      const ed = el('button', 'btn sm', 'Editar'); ed.onclick = () => comboEditor(cb);
      const dl = el('button', 'btn sm danger', 'Apagar');
      dl.onclick = async () => { if (!confirm('Apagar o combo "' + cb.name + '"?')) return; await api('/api/combos/' + cb.id, { method: 'DELETE' }); await refresh(); setView('combos'); toast('Combo apagado'); };
      row.appendChild(ed); row.appendChild(dl); card.appendChild(row);
      grid.appendChild(card);
    });
    c.appendChild(grid);
    if (!opts.length) c.appendChild(el('p', 'muted section', 'Conecte um provedor (aba Provedores) e busque os modelos para montar um combo.'));
  }
  function comboEditor(cb) {
    const opts = availableOptions();
    const steps = cb ? cb.steps.map(s => ({ ...s })) : [];
    const box = el('div', 'modal');
    box.appendChild(el('h2', null, cb ? 'Editar combo' : 'Novo combo'));
    const name = el('input'); name.placeholder = 'Nome (ex.: rapido-e-barato)'; name.value = cb ? cb.name : '';
    const lab = el('label', null, 'Nome'); lab.appendChild(name); box.appendChild(lab);
    const to = el('input'); to.type = 'number'; to.min = 1; to.max = 60; to.value = cb ? cb.timeoutMs / 1000 : 5;
    const lab2 = el('label', null, 'Tempo máximo por provedor (segundos)'); lab2.appendChild(to); box.appendChild(lab2);
    box.appendChild(el('div', 'small muted', 'Ordem de tentativa (de cima para baixo)'));
    const stepsBox = el('div', 'steps'); box.appendChild(stepsBox);
    const addRow = el('div', 'add-row');
    const sel = el('select');
    if (!opts.length) { const o = el('option', null, 'Nenhum modelo disponível'); sel.appendChild(o); }
    opts.forEach((o, i) => { const op = el('option', null, o.label); op.value = i; sel.appendChild(op); });
    const addBtn = el('button', 'btn', 'Adicionar'); addBtn.disabled = !opts.length;
    addBtn.onclick = () => { const o = opts[+sel.value]; if (o) { steps.push({ provider: o.provider, model: o.model }); draw(); } };
    addRow.appendChild(sel); addRow.appendChild(addBtn); box.appendChild(addRow);

    function draw() {
      stepsBox.innerHTML = '';
      if (!steps.length) stepsBox.appendChild(el('p', 'muted small', 'Nenhum passo ainda.'));
      steps.forEach((s, i) => {
        const r = el('div', 'step');
        r.appendChild(el('div', 'idx', String(i + 1)));
        const t = el('div', 'txt'); t.appendChild(el('b', null, s.model)); t.appendChild(el('span', null, (provById[s.provider] || {}).name || s.provider)); r.appendChild(t);
        const up = el('button', null, '↑'); up.onclick = () => { if (i > 0) { [steps[i - 1], steps[i]] = [steps[i], steps[i - 1]]; draw(); } };
        const dn = el('button', null, '↓'); dn.onclick = () => { if (i < steps.length - 1) { [steps[i + 1], steps[i]] = [steps[i], steps[i + 1]]; draw(); } };
        const rm = el('button', null, '✕'); rm.onclick = () => { steps.splice(i, 1); draw(); };
        r.appendChild(up); r.appendChild(dn); r.appendChild(rm);
        stepsBox.appendChild(r);
      });
    }
    draw();
    const acts = el('div', 'modal-actions');
    const cancel = el('button', 'btn', 'Cancelar'); cancel.onclick = closeModal;
    const save = el('button', 'btn primary', 'Salvar combo');
    save.onclick = async () => {
      try {
        const body = { name: name.value, timeoutMs: Math.round(Number(to.value) * 1000), steps };
        if (cb) await api('/api/combos/' + cb.id, { method: 'PUT', body });
        else await api('/api/combos', { method: 'POST', body });
        await refresh(); closeModal(); setView('combos'); toast('Combo salvo');
      } catch (e) { toast(e.message); }
    };
    acts.appendChild(cancel); acts.appendChild(save); box.appendChild(acts);
    openModal(box);
  }

  /* ===== Agentes ===== */
  const AGENTS = [
    { name: 'Claude Code', how: 'Usa API no formato Anthropic (/v1/messages). Configure um endpoint compatível no TurboRouter antes de usar.', code: 'export ANTHROPIC_BASE_URL={ENDPOINT_ROOT}\nexport ANTHROPIC_AUTH_TOKEN={KEY}' },
    { name: 'Codex (OpenAI)', how: 'Aponte o Codex para o endpoint OpenAI-compatível.', code: 'export OPENAI_BASE_URL={ENDPOINT}\nexport OPENAI_API_KEY={KEY}' },
    { name: 'DeepSeek (app/CLI)', how: 'Configure como provedor OpenAI-compatível personalizado.', code: 'base_url = {ENDPOINT}\napi_key  = {KEY}' },
    { name: 'Harness', how: 'Configure como provedor OpenAI-compatível personalizado.', code: 'base_url = {ENDPOINT}\napi_key  = {KEY}' },
    { name: 'Qoder', how: 'Adicione um provedor OpenAI-compatível personalizado.', code: 'Base URL: {ENDPOINT}\nAPI Key: {KEY}' },
    { name: 'Cursor', how: 'Settings → Models → Override OpenAI Base URL.', code: 'Override OpenAI Base URL: {ENDPOINT}\nOpenAI API Key: {KEY}' },
    { name: 'Antigravity', how: 'Adicione um provedor OpenAI-compatível personalizado.', code: 'Base URL: {ENDPOINT}\nAPI Key: {KEY}' },
    { name: 'OpenClaw', how: 'Configure como provedor OpenAI-compatível.', code: 'baseUrl: {ENDPOINT}\napiKey: {KEY}' },
    { name: 'Cline / Roo Code', how: 'Escolha "OpenAI Compatible" como provedor.', code: 'Base URL: {ENDPOINT}\nAPI Key: {KEY}' },
    { name: 'Kilo Code', how: 'Escolha "OpenAI Compatible" como provedor.', code: 'Base URL: {ENDPOINT}\nAPI Key: {KEY}' },
    { name: 'Aider', how: 'Use as variáveis do OpenAI.', code: 'export OPENAI_API_BASE={ENDPOINT}\nexport OPENAI_API_KEY={KEY}\naider --model openai/{COMBO}' },
    { name: 'OpenCode', how: 'Adicione um provedor OpenAI-compatível no config.', code: 'baseURL: {ENDPOINT}\napiKey: {KEY}' },
    { name: 'Gemini CLI / Windsurf / Continue', how: 'Use o provedor OpenAI-compatível do app.', code: 'Base URL: {ENDPOINT}\nAPI Key: {KEY}' }
  ];
  function viewAgents(c) {
    const note = el('div', 'hint-box', 'Substitua {KEY} pela chave criada em "Endpoint & Chave" e {COMBO} pelo nome do combo. Alguns agentes exigem formato Anthropic nativo; nesses casos a configuração aparece como planejada.');
    note.style.marginBottom = '14px';
    c.appendChild(note);
    const grid = el('div', 'grid');
    AGENTS.forEach(a => {
      const card = el('div', 'card agent');
      card.appendChild(el('h3', null, a.name));
      card.appendChild(el('div', 'desc', a.how));
      card.appendChild(el('div', 'code', a.code.replace('{ENDPOINT_ROOT}', location.origin).replace('{ENDPOINT}', ENDPOINT).replace('{KEY}', 'sk-tr-…').replace('{COMBO}', 'seu-combo')));
      grid.appendChild(card);
    });
    c.appendChild(grid);
  }

  /* ===== Logs ===== */
  async function viewLogs(c) {
    const box = el('div', 'panel'); c.appendChild(box);
    box.appendChild(el('p', 'muted', 'Carregando…'));
    try {
      const { logs } = await api('/api/logs');
      box.innerHTML = '';
      if (!logs.length) { box.appendChild(el('p', 'muted', 'Nenhuma requisição ainda.')); return; }
      const t = el('table');
      const h = el('tr'); ['Quando', 'Combo', 'Resultado', 'Tempo', 'Tentativas'].forEach(x => h.appendChild(el('th', null, x))); t.appendChild(h);
      logs.forEach(l => {
        const r = el('tr');
        r.appendChild(el('td', null, new Date(l.at).toLocaleString('pt-BR')));
        r.appendChild(el('td', null, l.combo));
        const w = l.winner ? el('td', 'ok', '✓ ' + ((provById[l.winner.provider] || {}).name || l.winner.provider) + ' · ' + l.winner.model) : el('td', 'bad', '✕ falhou');
        r.appendChild(w);
        r.appendChild(el('td', null, (l.ms / 1000).toFixed(2) + 's'));
        const att = el('td', 'small');
        att.textContent = (l.attempts || []).map(a => (a.model || '?') + ': ' + (a.error || 'ok')).join(' | ') || '—';
        r.appendChild(att);
        t.appendChild(r);
      });
      box.appendChild(t);
    } catch (e) { box.textContent = e.message; }
  }

  /* ===== Configurações ===== */
  function viewSettings(c) {
    const p = el('div', 'panel');
    p.appendChild(el('h2', null, 'Trocar senha'));
    const fr = el('div', 'form-grid');
    const cur = el('input'); cur.type = 'password'; cur.placeholder = 'Senha atual';
    const nw = el('input'); nw.type = 'password'; nw.placeholder = 'Nova senha (mín. 8)';
    fr.appendChild(cur); fr.appendChild(nw);
    p.appendChild(fr);
    const b = el('button', 'btn primary', 'Atualizar senha');
    b.onclick = async () => {
      try { await api('/api/password', { method: 'POST', body: { current: cur.value, next: nw.value } }); toast('Senha atualizada'); cur.value = ''; nw.value = ''; me.mustChangePassword = false; }
      catch (e) { toast(e.message); }
    };
    p.appendChild(b);
    c.appendChild(p);
    const s = el('div', 'panel');
    s.appendChild(el('h2', null, 'Sessão'));
    s.appendChild(el('p', 'muted small', 'Conta local protegida por senha.'));
    const out = el('button', 'btn danger', 'Sair'); out.onclick = () => logout();
    s.appendChild(out);
    c.appendChild(s);
  }

  /* ===== modal ===== */
  function openModal(node) { const m = $('modal'); $('modalBox').innerHTML = ''; $('modalBox').appendChild(node); m.hidden = false; }
  function closeModal() { $('modal').hidden = true; $('modalBox').innerHTML = ''; }
  $('modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  boot();
})();
