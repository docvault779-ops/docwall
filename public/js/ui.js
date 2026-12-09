/* Shared helpers: API calls, icons, formatting, modal, toast. */
(function () {
  const ICONS = {
    logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v16H4z"/><path d="M4 10h16M10 4v16"/></svg>',
    dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>',
    fileText: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    grad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>',
    logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h18M3 6h18M3 18h18"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',
    chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    chevR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
    chevD: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    infinity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.18 8.03a4 4 0 1 1 0 7.94c-2.1 0-3.7-1.6-6.18-3.97C9.52 9.63 7.92 8.03 5.82 8.03a4 4 0 1 0 0 7.94c2.1 0 3.7-1.6 6.18-3.97 2.48-2.37 4.08-3.97 6.18-3.97z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><path d="M7 7h.01"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
    inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>',
    sheet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    unlock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
  };
  const icon = (n) => ICONS[n] || '';

  /* Every password box gets a show/hide eye button. Runs on load and for anything added later (modals). */
  function enhancePasswords(root) {
    (root.querySelectorAll ? root.querySelectorAll('input[type=password]') : []).forEach((input) => {
      if (input.closest('.pw-wrap')) return;
      const wrap = document.createElement('div'); wrap.className = 'pw-wrap';
      input.parentNode.insertBefore(wrap, input); wrap.appendChild(input);
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'pw-toggle'; btn.title = 'Show password'; btn.setAttribute('aria-label', 'Show password');
      btn.innerHTML = ICONS.eye;
      btn.onclick = () => {
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.innerHTML = show ? ICONS.eyeOff : ICONS.eye;
        btn.title = btn.ariaLabel = show ? 'Hide password' : 'Show password';
        input.focus();
      };
      wrap.appendChild(btn);
    });
  }
  const startPasswordWatcher = () => {
    enhancePasswords(document);
    new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) enhancePasswords(n); })))
      .observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startPasswordWatcher); else startPasswordWatcher();

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  async function api(method, path, body) {
    const opts = { method, headers: {}, credentials: 'same-origin' };
    if (body !== undefined) { opts.headers['Content-Type'] = 'application/json'; opts.body = JSON.stringify(body); }
    const res = await fetch(path, opts);
    let data = null;
    try { data = await res.json(); } catch (_) { data = {}; }
    if (!res.ok) {
      const err = new Error(data.error || `Request failed (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return data;
  }

  function fmtDate(iso, withTime = true) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d)) return iso;
    const date = d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
    if (!withTime) return date;
    return date + ', ' + d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  }
  function fmtDue(iso) { return iso ? fmtDate(iso) : 'No deadline'; }
  function relDue(iso) {
    if (!iso) return 'submit any time';
    const d = new Date(iso); if (isNaN(d)) return '';
    const diff = d - Date.now(); const abs = Math.abs(diff);
    const days = Math.floor(abs / 86400000), hrs = Math.floor((abs % 86400000) / 3600000), mins = Math.floor((abs % 3600000) / 60000);
    let t = days ? `${days}d ${hrs}h` : hrs ? `${hrs}h ${mins}m` : `${mins}m`;
    return diff >= 0 ? `due in ${t}` : `${t} overdue`;
  }
  function fmtSize(n) {
    if (n == null) return '';
    if (n < 1024) return n + ' B';
    if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
    return (n / 1048576).toFixed(1) + ' MB';
  }
  function fileType(name) {
    const ext = (name.split('.').pop() || '').toLowerCase();
    const cls = /pdf/.test(ext) ? 'pdf' : /docx?|txt|md|rtf|odt|pptx?/.test(ext) ? 'doc' : /png|jpe?g|gif|webp|svg|bmp/.test(ext) ? 'img'
      : /zip|rar|7z|tar|gz/.test(ext) ? 'zip' : /xlsx?|csv|ods/.test(ext) ? 'sheet' : /py|js|java|c|cpp|h|html|css|json|ipynb|sql|sh/.test(ext) ? 'code' : 'other';
    return { ext: (ext || 'file').slice(0, 5).toUpperCase(), cls };
  }
  function fileItem(f, kind, extra = '') {
    const t = fileType(f.filename);
    return `<div class="file-item">
      <span class="ftype ${t.cls}">${esc(t.ext)}</span>
      <span class="fname" title="${esc(f.filename)}">${esc(f.filename)}</span>
      <span class="fsize">${fmtSize(f.size)}</span>
      <a class="btn btn-sm" href="/api/files/${kind}/${f.id}" download="${esc(f.filename)}" title="Download">${icon('download')} Download</a>${extra}
    </div>`;
  }
  function initials(name) { return (name || '?').split(/\s+/).slice(0, 2).map((p) => p[0]).join('').toUpperCase(); }

  function readFileAsBase64(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result).split(',')[1] || '');
      r.onerror = reject;
      r.readAsDataURL(file);
    });
  }

  /* Pending-upload picker used by both apps */
  function filePicker(container, { maxFiles = 10, maxMB = 25 } = {}) {
    const files = [];
    container.innerHTML = `
      <label class="dropzone">${icon('upload')}<div><strong>Click to choose files</strong> or drag & drop</div>
        <div class="hint">Up to ${maxFiles} files, ${maxMB} MB each</div><input type="file" multiple></label>
      <div class="file-list pending" style="margin-top:10px"></div>`;
    const zone = container.querySelector('.dropzone'), input = container.querySelector('input'), list = container.querySelector('.pending');
    function render() {
      list.innerHTML = files.map((f, i) => {
        const t = fileType(f.name);
        return `<div class="file-item"><span class="ftype ${t.cls}">${esc(t.ext)}</span><span class="fname">${esc(f.name)}</span>
          <span class="fsize">${fmtSize(f.size)}</span><button type="button" class="icon-btn" data-i="${i}" title="Remove">${icon('x')}</button></div>`;
      }).join('');
      list.querySelectorAll('button').forEach((b) => b.onclick = () => { files.splice(+b.dataset.i, 1); render(); });
    }
    function add(fl) {
      for (const f of fl) {
        if (files.length >= maxFiles) { toast(`You can attach at most ${maxFiles} files.`, 'bad'); break; }
        if (f.size > maxMB * 1048576) { toast(`${f.name} is larger than ${maxMB} MB.`, 'bad'); continue; }
        files.push(f);
      }
      render();
    }
    input.onchange = () => { add(input.files); input.value = ''; };
    ['dragenter', 'dragover'].forEach((ev) => zone.addEventListener(ev, (e) => { e.preventDefault(); zone.classList.add('over'); }));
    ['dragleave', 'drop'].forEach((ev) => zone.addEventListener(ev, (e) => { e.preventDefault(); zone.classList.remove('over'); }));
    zone.addEventListener('drop', (e) => add(e.dataTransfer.files));
    return {
      files,
      async payload() {
        const out = [];
        for (const f of files) out.push({ name: f.name, data: await readFileAsBase64(f) });
        return out;
      },
    };
  }

  /* Toasts */
  let toastBox;
  function toast(msg, type = '') {
    if (!toastBox) { toastBox = document.createElement('div'); toastBox.className = 'toasts'; document.body.appendChild(toastBox); }
    const t = document.createElement('div'); t.className = 'toast ' + type; t.textContent = msg; toastBox.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity .3s'; setTimeout(() => t.remove(), 300); }, 3200);
  }

  /* Modal */
  function modal({ title, body, footer = '', wide = false, onOpen }) {
    close();
    const bg = document.createElement('div'); bg.className = 'modal-bg';
    bg.innerHTML = `<div class="modal ${wide ? 'wide' : ''}" role="dialog" aria-modal="true">
      <div class="modal-head"><h2>${esc(title)}</h2><button class="icon-btn" data-close title="Close">${icon('x')}</button></div>
      <div class="modal-body">${body}</div>${footer ? `<div class="modal-foot">${footer}</div>` : ''}</div>`;
    bg.addEventListener('click', (e) => { if (e.target === bg || e.target.closest('[data-close]')) close(); });
    document.body.appendChild(bg);
    document.addEventListener('keydown', escClose);
    if (onOpen) onOpen(bg.querySelector('.modal'));
    return bg.querySelector('.modal');
  }
  function escClose(e) { if (e.key === 'Escape') close(); }
  function close() { document.querySelectorAll('.modal-bg').forEach((m) => m.remove()); document.removeEventListener('keydown', escClose); }
  function confirmDialog(title, text, { danger = true, okLabel = 'Delete' } = {}) {
    return new Promise((resolve) => {
      const m = modal({ title, body: `<p style="color:var(--text-secondary)">${esc(text)}</p>`,
        footer: `<button class="btn" data-close>Cancel</button><button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-ok>${esc(okLabel)}</button>` });
      m.querySelector('[data-ok]').onclick = () => { close(); resolve(true); };
      m.closest('.modal-bg').addEventListener('click', (e) => { if (e.target === m.closest('.modal-bg') || e.target.closest('[data-close]')) resolve(false); });
    });
  }

  function emptyState(iconName, title, text) {
    return `<div class="empty">${icon(iconName)}<h3>${esc(title)}</h3><div>${esc(text)}</div></div>`;
  }

  /* Session guard shared by both apps */
  async function requireUser(role) {
    try {
      const { user, view_as, portal } = await api('GET', '/api/me');
      if (user.role === role) return user;
      // A teacher opening the student portal sees it through a chosen student's eyes.
      if (role === 'student' && user.role === 'teacher') {
        if (view_as) return { ...view_as, preview_by: user };
        location.href = portal === 'student' ? '/student/login' : '/teacher#/student-view';
        return null;
      }
      location.href = `/${role}/login`; return null;
    } catch (_) { location.href = `/${role}/login`; return null; }
  }

  /* Sign out with an "Are you sure?" step. */
  async function confirmLogout(role) {
    const ok = await confirmDialog('Sign out?', 'Are you sure you want to sign out of DocVault? You will need your email or ID and password to sign in again.', { danger: true, okLabel: 'Sign out' });
    if (ok) logout(role);
  }

  /* Rename yourself: a limited number of times (the server enforces the limit). */
  function renameDialog(user, onDone) {
    const left = user.name_changes_left ?? 0;
    if (left <= 0) {
      modal({ title: 'Change your name', body: `<p style="color:var(--text-secondary)">You have already changed your name twice, which is the limit. ${user.role === 'student' ? 'Ask a teacher' : 'Ask another teacher'} to change it for you.</p>`, footer: '<button class="btn btn-primary" data-close>OK</button>' });
      return;
    }
    const m = modal({
      title: 'Change your name',
      body: `<form id="rn-form" novalidate>
        <div class="form-error" id="rn-err" hidden></div>
        <div class="field"><label for="rn-name">Your name</label><input id="rn-name" name="name" maxlength="80" required value="${esc(user.name)}" autocomplete="name"></div>
        <div class="callout ${left === 1 ? 'warn' : 'info'}" style="font-size:13px">${icon(left === 1 ? 'alert' : 'edit')}<div>${left === 1
          ? '<strong>This is your last name change.</strong> After this, only a teacher can change it.'
          : `You can change your name <strong>${left} more times</strong>. Teachers and classmates see this name.`}</div></div>
      </form>`,
      footer: `<button class="btn" data-close>Cancel</button><button class="btn btn-primary" data-save>${icon('check')} Save name</button>`,
    });
    const input = m.querySelector('#rn-name'), err = m.querySelector('#rn-err'), save = m.querySelector('[data-save]');
    input.focus(); input.select();
    const submit = async () => {
      err.hidden = true;
      const name = input.value.replace(/\s+/g, ' ').trim();
      if (name.length < 2) { err.textContent = 'Please enter your name (at least 2 letters).'; err.hidden = false; return; }
      if (name === user.name) { err.textContent = 'That is already your name.'; err.hidden = false; return; }
      save.disabled = true;
      try {
        const { user: updated } = await api('POST', '/api/me/name', { name });
        close(); Object.assign(user, { name: updated.name, name_changes_left: updated.name_changes_left });
        toast(updated.name_changes_left ? `Name changed. ${updated.name_changes_left} change${updated.name_changes_left > 1 ? 's' : ''} left.` : 'Name changed. That was your last change.', 'ok');
        if (onDone) onDone(user);
      } catch (ex) { err.textContent = ex.message; err.hidden = false; save.disabled = false; }
    };
    save.onclick = submit;
    m.querySelector('#rn-form').onsubmit = (e) => { e.preventDefault(); submit(); };
  }

  /* The avatar in the top-right corner opens this menu: Rename and Sign out (or Exit preview). */
  function accountMenu(button, { user, role, preview = null, onRename }) {
    let menu = null;
    const shut = () => {
      if (!menu) return;
      menu.classList.remove('show'); const m = menu; menu = null;
      setTimeout(() => m.remove(), 160);
      button.setAttribute('aria-expanded', 'false');
      document.removeEventListener('pointerdown', outside, true); document.removeEventListener('keydown', onKey); window.removeEventListener('resize', shut);
    };
    const outside = (e) => { if (menu && !menu.contains(e.target) && !button.contains(e.target)) shut(); };
    const onKey = (e) => {
      if (e.key === 'Escape') { shut(); button.focus(); return; }
      if (!menu || !['ArrowDown', 'ArrowUp'].includes(e.key)) return;
      e.preventDefault();
      const items = [...menu.querySelectorAll('.acct-item')], i = items.indexOf(document.activeElement);
      items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
    };
    function openMenu() {
      const left = user.name_changes_left ?? 0;
      menu = document.createElement('div');
      menu.className = 'acct-menu lg-glass'; menu.setAttribute('role', 'menu');
      menu.innerHTML = `
        <div class="acct-head"><div class="avatar">${esc(initials(user.name))}</div><div class="min0"><div class="acct-name">${esc(user.name)}</div><div class="acct-mail">${esc(user.email || user.roll_no || '')}</div></div></div>
        ${preview
          ? `<div class="acct-note">You are previewing as this student.</div>
             <button type="button" class="acct-item" role="menuitem" data-act="exit">${icon('x')}<span>Exit preview</span></button>`
          : `<button type="button" class="acct-item" role="menuitem" data-act="rename">${icon('edit')}<span>Rename</span><em class="${left ? '' : 'none'}">${left ? `${left} left` : 'used up'}</em></button>
             <div class="acct-sep"></div>
             <button type="button" class="acct-item danger" role="menuitem" data-act="logout">${icon('logout')}<span>Sign out</span></button>`}`;
      document.body.appendChild(menu);
      const r = button.getBoundingClientRect(), w = menu.offsetWidth;
      menu.style.top = (r.bottom + 10) + 'px';
      menu.style.left = Math.max(10, Math.min(r.right - w, window.innerWidth - w - 10)) + 'px';
      requestAnimationFrame(() => menu && menu.classList.add('show'));
      button.setAttribute('aria-expanded', 'true');
      menu.querySelector('.acct-item').focus({ preventScroll: true });
      menu.addEventListener('click', (e) => {
        const act = e.target.closest('[data-act]')?.dataset.act; if (!act) return;
        shut();
        if (act === 'rename') renameDialog(user, onRename);
        else if (act === 'logout') confirmLogout(role);
        else if (act === 'exit') exitPreview();
      });
      document.addEventListener('pointerdown', outside, true); document.addEventListener('keydown', onKey); window.addEventListener('resize', shut);
    }
    button.onclick = () => (menu ? shut() : openMenu());
  }

  async function logout(role) {
    try { await api('POST', '/api/auth/logout'); } catch (_) {}
    location.href = `/${role}/login`;
  }

  async function exitPreview() {
    try { await api('DELETE', '/api/preview'); } catch (_) {}
    location.href = '/teacher#/student-view';
  }

  function copyText(text) {
    return navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject(new Error('Clipboard unavailable'));
  }

  /* Server hours: the college PC runs DocVault only during working hours (e.g. 09:00-17:00). */
  let configPromise = null;
  function config() {
    if (!configPromise) configPromise = api('GET', '/api/config').catch(() => ({}));
    return configPromise;
  }
  function hoursLabel(hours) { return hours ? `${hours[0]}–${hours[1]}` : ''; }
  // True when the time of day of a deadline falls while the server is switched off.
  function outsideHours(dueAt, hours) {
    if (!hours || !dueAt) return false;
    const t = String(dueAt).slice(11, 16);
    return t.length === 5 && (t < hours[0] || t > hours[1]);
  }

  /* ---- Liquid Glass date & time picker (with an optional "No deadline") ---- */
  // Value format: 'YYYY-MM-DDTHH:MM', or '' for no deadline. Returns { value (get/set), input }.
  function dateTimePicker(host, opts = {}) {
    const { name = 'due_at', hours = null, allowNone = true } = opts;
    const pad = (n) => String(n).padStart(2, '0');
    const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const toMin = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
    const st = { date: null, h: 17, m: 0, none: false, view: null, open: false };

    host.innerHTML = `<div class="dtp"><input type="hidden" name="${esc(name)}">
      <button type="button" class="dtp-trigger" aria-haspopup="dialog" aria-expanded="false">
        <span class="dtp-ico">${icon('calendar')}</span><span class="dtp-label"></span><span class="dtp-chev">${icon('chevD')}</span></button></div>`;
    const input = host.querySelector('input'), trigger = host.querySelector('.dtp-trigger'), label = host.querySelector('.dtp-label');
    const scrim = document.createElement('div'); scrim.className = 'dtp-scrim';
    const pop = document.createElement('div'); pop.className = 'dtp-pop lg-glass'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Choose deadline');

    function parse(v) {
      const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(v || '');
      if (!m) { st.date = null; st.none = allowNone; return; }
      st.date = new Date(+m[1], +m[2] - 1, +m[3]); st.h = +m[4]; st.m = +m[5]; st.none = false;
    }
    function value() {
      if (st.none || !st.date) return '';
      const d = st.date; return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(st.h)}:${pad(st.m)}`;
    }
    const fmtTime = (h, m) => `${((h + 11) % 12) + 1}:${pad(m)} ${h < 12 ? 'AM' : 'PM'}`;
    const offHours = (h, m) => hours && (h * 60 + m < toMin(hours[0]) || h * 60 + m > toMin(hours[1]));
    function sync(fire = true) {
      input.value = value();
      label.innerHTML = input.value
        ? `<strong>${st.date.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</strong><span class="dtp-time">${fmtTime(st.h, st.m)}</span>`
        : `<strong>No deadline</strong><span class="dtp-time">Students can submit any time</span>`;
      trigger.classList.toggle('is-none', !input.value);
      if (fire) input.dispatchEvent(new Event('input', { bubbles: true }));
    }

    function render() {
      const view = st.view, y = view.getFullYear(), mo = view.getMonth();
      const first = new Date(y, mo, 1), start = new Date(y, mo, 1 - first.getDay());
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const same = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
      let days = '';
      for (let i = 0; i < 42; i++) {
        const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
        const cls = ['dtp-day', d.getMonth() !== mo && 'out', same(d, today) && 'today', same(d, st.date) && 'sel', d < today && 'past'].filter(Boolean).join(' ');
        days += `<button type="button" class="${cls}" data-day="${d.getFullYear()}-${d.getMonth()}-${d.getDate()}" tabindex="${same(d, st.date) || (!st.date && same(d, today)) ? 0 : -1}" aria-label="${d.toDateString()}">${d.getDate()}</button>`;
      }
      const h12 = ((st.h + 11) % 12) + 1, pm = st.h >= 12;
      const minutes = [0, 15, 30, 45]; if (!minutes.includes(st.m)) minutes.push(st.m); minutes.sort((a, b) => a - b);
      const quick = [['09:00', 'Morning'], ['12:00', 'Noon']];
      if (hours) quick.push([hours[1], 'Server closes']); else quick.push(['17:00', 'Evening']);
      if (!hours) quick.push(['23:59', 'End of day']);
      pop.innerHTML = `
        <div class="dtp-body ${st.none ? 'is-none' : ''}">
          <div class="dtp-cal">
            <div class="dtp-head">
              <div class="dtp-month">${MONTHS[mo]} <span>${y}</span></div>
              <div class="dtp-nav"><button type="button" class="lg-btn" data-nav="-1" aria-label="Previous month">${icon('chevL')}</button><button type="button" class="lg-btn" data-nav="1" aria-label="Next month">${icon('chevR')}</button></div>
            </div>
            <div class="dtp-week">${['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((w) => `<span>${w}</span>`).join('')}</div>
            <div class="dtp-grid">${days}</div>
          </div>
          <div class="dtp-side">
            <div class="dtp-sec">Time</div>
            <div class="dtp-clock">${fmtTime(st.h, st.m)}${offHours(st.h, st.m) ? '<span class="dtp-off-tag">server off</span>' : ''}</div>
            <div class="dtp-hours">${Array.from({ length: 12 }, (_, i) => i + 1).map((hh) => { const h24 = (hh % 12) + (pm ? 12 : 0); return `<button type="button" class="lg-chip ${hh === h12 ? 'sel' : ''} ${offHours(h24, 0) && offHours(h24, 59) ? 'off' : ''}" data-h="${hh}">${hh}</button>`; }).join('')}</div>
            <div class="dtp-mins">${minutes.map((mm) => `<button type="button" class="lg-chip ${mm === st.m ? 'sel' : ''}" data-m="${mm}">:${pad(mm)}</button>`).join('')}</div>
            <div class="lg-seg" role="group" aria-label="AM or PM"><button type="button" class="${!pm ? 'sel' : ''}" data-ap="am">AM</button><button type="button" class="${pm ? 'sel' : ''}" data-ap="pm">PM</button></div>
            <div class="dtp-quick">${quick.map(([t, l]) => `<button type="button" class="lg-chip wide ${value().endsWith(t) ? 'sel' : ''}" data-q="${t}"><b>${fmtTime(...t.split(':').map(Number))}</b><small>${l}</small></button>`).join('')}</div>
            ${hours ? `<div class="dtp-note">Server on ${hoursLabel(hours)}</div>` : ''}
          </div>
        </div>
        <div class="dtp-foot">
          ${allowNone ? `<label class="lg-switch"><input type="checkbox" data-none ${st.none ? 'checked' : ''}><span class="track"><span class="thumb"></span></span><span class="txt">${icon('infinity')} No deadline</span></label>` : '<span></span>'}
          <div class="dtp-actions"><button type="button" class="lg-btn text" data-today>Today</button><button type="button" class="lg-btn primary" data-done>Done</button></div>
        </div>`;
      if (st.open) place();
    }

    function setTime(h, m) { st.h = h; st.m = m; if (!st.date) st.date = new Date(st.view); st.none = false; sync(); render(); }
    pop.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.nav) { st.view = new Date(st.view.getFullYear(), st.view.getMonth() + +b.dataset.nav, 1); render(); return; }
      if (b.dataset.day) { const [yy, mm, dd] = b.dataset.day.split('-').map(Number); st.date = new Date(yy, mm, dd); st.none = false; if (mm !== st.view.getMonth()) st.view = new Date(yy, mm, 1); sync(); render(); pop.querySelector('.dtp-day.sel')?.focus(); return; }
      if (b.dataset.h) { const hh = +b.dataset.h; setTime((hh % 12) + (st.h >= 12 ? 12 : 0), st.m); return; }
      if (b.dataset.m != null && b.dataset.m !== undefined && b.hasAttribute('data-m')) { setTime(st.h, +b.dataset.m); return; }
      if (b.dataset.ap) { const pmWanted = b.dataset.ap === 'pm'; setTime((st.h % 12) + (pmWanted ? 12 : 0), st.m); return; }
      if (b.dataset.q) { const [h, m] = b.dataset.q.split(':').map(Number); setTime(h, m); return; }
      if (b.hasAttribute('data-today')) { const t = new Date(); st.date = new Date(t.getFullYear(), t.getMonth(), t.getDate()); st.view = new Date(t.getFullYear(), t.getMonth(), 1); st.none = false; sync(); render(); return; }
      if (b.hasAttribute('data-done')) close();
    });
    pop.addEventListener('change', (e) => {
      if (!e.target.matches('[data-none]')) return;
      st.none = e.target.checked;
      if (!st.none && !st.date) { const t = new Date(); st.date = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 7); st.view = new Date(st.date.getFullYear(), st.date.getMonth(), 1); }
      sync(); render();
    });
    pop.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); trigger.focus(); return; }
      const day = e.target.closest('.dtp-day'); if (!day) return;
      const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
      if (step) {
        e.preventDefault();
        const base = st.date || new Date(); st.date = new Date(base.getFullYear(), base.getMonth(), base.getDate() + step); st.none = false;
        st.view = new Date(st.date.getFullYear(), st.date.getMonth(), 1); sync(); render(); pop.querySelector('.dtp-day.sel')?.focus();
      } else if (e.key === 'Enter' && e.target.classList.contains('sel')) { e.preventDefault(); close(); trigger.focus(); }
    });

    function place() {
      const vw = window.innerWidth, vh = window.innerHeight;
      if (vw < 640) { pop.classList.add('sheet'); pop.style.cssText = ''; return; }
      pop.classList.remove('sheet');
      const r = trigger.getBoundingClientRect(), w = Math.min(600, vw - 24);
      pop.style.width = w + 'px';
      const h = pop.offsetHeight;
      let top = r.bottom + 10;
      if (top + h > vh - 12) top = r.top - h - 10 >= 12 ? r.top - h - 10 : Math.max(12, vh - h - 12);
      pop.style.left = Math.min(Math.max(12, r.right - w), vw - w - 12) + 'px';
      pop.style.top = top + 'px';
    }
    const outside = (e) => { if (!pop.contains(e.target) && !trigger.contains(e.target)) close(); };
    const reflow = () => st.open && place();
    function open() {
      if (st.open) return;
      st.open = true; st.view = new Date((st.date || new Date()).getFullYear(), (st.date || new Date()).getMonth(), 1);
      document.body.append(scrim, pop); render();
      requestAnimationFrame(() => { scrim.classList.add('show'); pop.classList.add('show'); (pop.querySelector('.dtp-day[tabindex="0"]') || pop.querySelector('[data-done]')).focus({ preventScroll: true }); });
      trigger.setAttribute('aria-expanded', 'true');
      document.addEventListener('pointerdown', outside, true); window.addEventListener('resize', reflow); window.addEventListener('scroll', reflow, true);
    }
    function close() {
      if (!st.open) return;
      st.open = false; trigger.setAttribute('aria-expanded', 'false');
      scrim.classList.remove('show'); pop.classList.remove('show');
      setTimeout(() => { if (!st.open) { pop.remove(); scrim.remove(); } }, 180);
      document.removeEventListener('pointerdown', outside, true); window.removeEventListener('resize', reflow); window.removeEventListener('scroll', reflow, true);
    }
    trigger.onclick = () => (st.open ? close() : open());

    parse(opts.value); sync(false);
    return {
      input,
      get value() { return value(); },
      set value(v) { parse(v); sync(); if (st.open) { st.view = new Date((st.date || new Date()).getFullYear(), (st.date || new Date()).getMonth(), 1); render(); } },
      close,
    };
  }

  function setupSidebarToggle() {
    const btn = document.querySelector('.menu-btn'), sb = document.querySelector('.sidebar');
    if (!btn || !sb) return;
    btn.onclick = () => sb.classList.toggle('open');
    document.addEventListener('click', (e) => { if (sb.classList.contains('open') && !sb.contains(e.target) && !btn.contains(e.target)) sb.classList.remove('open'); });
  }

  /* Phone back button (top-left on every page). Goes back through the pages visited in this tab;
     with nothing to go back to it moves up one level (detail -> list -> dashboard, login -> home). */
  function upFrom(hash) {
    const path = (hash || '#/dashboard').split('?')[0];
    if (hash.includes('?')) return path;
    const parts = path.replace(/^#\//, '').split('/');
    if (parts.length <= 1) return '#/dashboard';
    parts.pop();
    if (parts[parts.length - 1] === 'filter') parts.pop();
    const up = '#/' + parts.join('/');
    return up === '#/assignment' ? '#/assignments' : up;
  }
  function setupBackButton() {
    const topbar = document.querySelector('.topbar');
    const authSide = document.querySelector('.auth-side');
    if (!topbar && !authSide) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = topbar ? 'icon-btn back-btn' : 'back-btn back-btn-dark';
    btn.setAttribute('aria-label', 'Back');
    btn.title = 'Back';
    btn.innerHTML = ICONS.chevL;
    if (topbar) {
      const visited = [location.hash || '#/dashboard'];
      let goingUp = false;   // moving up replaces the current entry, so Back never returns to it
      const sync = () => { btn.hidden = visited.length <= 1 && (location.hash || '#/dashboard').split('?')[0] === '#/dashboard'; };
      window.addEventListener('hashchange', () => {
        const h = location.hash || '#/dashboard';
        if (goingUp) { goingUp = false; visited[visited.length - 1] = h; }
        else if (visited.length > 1 && visited[visited.length - 2] === h) visited.pop();
        else if (visited[visited.length - 1] !== h) visited.push(h);
        sync();
      });
      btn.onclick = () => {
        if (visited.length > 1) history.back();
        else { goingUp = true; location.replace(upFrom(location.hash || '#/dashboard')); }
      };
      topbar.insertBefore(btn, topbar.firstChild);
      sync();
    } else {
      btn.onclick = () => {
        const signup = document.getElementById('signup-view'), show = document.getElementById('show-login');
        if (signup && !signup.hidden && show) show.click();
        else location.href = '/';
      };
      authSide.insertBefore(btn, authSide.firstChild);
    }
  }
  setupBackButton();

  window.UI = { confirmLogout, renameDialog, accountMenu, icon, esc, api, fmtDate, fmtDue, relDue, fmtSize, fileType, fileItem, filePicker, initials, toast, modal, closeModal: close, confirmDialog, emptyState, requireUser, logout, exitPreview, copyText, setupSidebarToggle, config, hoursLabel, outsideHours, dateTimePicker };
})();
