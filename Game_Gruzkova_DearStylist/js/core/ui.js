/* Общие элементы интерфейса: окна, уведомления, иконки, миниатюры. */
window.DS = window.DS || {};
DS.ICONS = {
  home: '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
  help: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5V14"/><circle cx="12" cy="17" r=".6" fill="currentColor"/></svg>',
  pause:
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7M14 8.5v7"/></svg>',
  play: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/></svg>',
  exit: '<svg viewBox="0 0 24 24"><path d="M14 4h5v16h-5"/><path d="M10 8l-4 4 4 4M6 12h10"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  download: '<svg viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  hanger:
    '<svg viewBox="0 0 60 30"><path d="M30 9a4 4 0 1 1 4-4" fill="none"/><path d="M30 9L4 26h52z" fill="none"/></svg>'
};
DS.UI = {
  el(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  },
  esc: s =>
    String(s).replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    ),
  // Окно; buttons: [{text, primary, value}] → Promise со значением нажатой кнопки
  modal(html, buttons = [{ text: 'Хорошо', primary: true, value: true }], cls = '') {
    return new Promise(res => {
      const back = this.el('div', 'modal-back'),
        box = this.el('div', 'modal panel ' + cls, html);
      const act = this.el('div', 'actions');
      buttons.forEach(b => {
        const x = this.el('button', 'btn' + (b.primary ? ' primary' : ''), b.text);
        x.onclick = () => {
          back.remove();
          res(b.value);
        };
        act.appendChild(x);
      });
      box.appendChild(act);
      back.appendChild(box);
      document.body.appendChild(back);
      const first = act.querySelector('.primary') || act.firstChild;
      if (first) first.focus();
    });
  },
  confirm(text, yes = 'Да', no = 'Отмена') {
    return this.modal(`<p>${text}</p>`, [
      { text: no, value: false },
      { text: yes, primary: true, value: true }
    ]);
  },
  toast(text, kind = '', ms = 1800) {
    const t = this.el('div', 'toast ' + kind, text);
    document.body.appendChild(t);
    setTimeout(() => {
      t.style.transition = 'opacity .3s';
      t.style.opacity = 0;
      setTimeout(() => t.remove(), 300);
    }, ms);
  },
  // Миниатюра: картинка 600×1200 обрезается по рамке bbox и вписывается в блок w×h
  thumb(item, w, h) {
    const d = this.el('div', 'thumb'),
      [x0, y0, x1, y1] = item.bbox || [0, 0, 600, 1200];
    const bw = x1 - x0,
      bh = y1 - y0,
      s = Math.min(w / bw, h / bh);
    Object.assign(d.style, {
      width: w + 'px',
      height: h + 'px',
      backgroundImage: `url("${item.img}")`,
      backgroundSize: `${600 * s}px ${1200 * s}px`,
      backgroundPosition: `${-x0 * s + (w - bw * s) / 2}px ${-y0 * s + (h - bh * s) / 2}px`
    });
    return d;
  },
  shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  pick: a => a[Math.floor(Math.random() * a.length)],
  itemTitle(it) {
    const T = DS.TEXT,
      col = DS.PALETTE.find(p => p.key === it.color);
    return `${it.name}\nКатегория: ${T.categories[it.cat]}\nЦвет: ${col ? col.name : it.color}\nСезон: ${it.seasons.map(s => T.seasons[s]).join(', ')}\nСтиль: ${it.styles.map(s => T.styles[s]).join(', ')}`;
  },
  // Шапка. На узком экране (до 600px) ссылки прячутся в выпадающую панель за кнопкой-бургером
  topbar(active) {
    const p = DS.Profile.active();
    return `<a class="logo" href="index.html"><img src="assets/logo/logo.png" alt=""><span>Dear Stylist</span></a><div class="spacer"></div>
      <button class="btn burger" type="button" aria-expanded="false" aria-controls="topnav" aria-label="Открыть меню"><span></span><span></span><span></span></button>
      <nav class="topnav" id="topnav" aria-label="Разделы игры">
      <span class="who">${p ? 'Игрок: <b>' + this.esc(p.nick) + '</b>' : ''}</span>
      <a class="btn small${active === 'index' ? ' primary' : ''}" href="index.html"${active === 'index' ? ' aria-current="page"' : ''}>Меню</a>
      <a class="btn small${active === 'atelier' ? ' primary' : ''}" href="atelier.html"${active === 'atelier' ? ' aria-current="page"' : ''}>Мастерская</a>
      <a class="btn small${active === 'rating' ? ' primary' : ''}" href="rating.html"${active === 'rating' ? ' aria-current="page"' : ''}>Рейтинг</a></nav>`;
  },
  // Открыть/закрыть панель бургера (open не задан — переключить)
  toggleNav(open) {
    const bar = document.getElementById('topbar'),
      btn = bar && bar.querySelector('.burger');
    if (!btn) return;
    if (open === undefined) open = !bar.classList.contains('nav-open');
    bar.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }
};
// Каталог по ID
DS.byId = id => DS.CATALOG.find(i => i.id === id) || (DS.CUSTOM || []).find(i => i.id === id);

// Бургер-меню: один обработчик на документ, работает и после перерисовки шапки
document.addEventListener('click', e => {
  if (e.target.closest('.topbar .burger')) DS.UI.toggleNav();
  else if (e.target.closest('.topnav a') || !e.target.closest('.topbar')) DS.UI.toggleNav(false);
});
document.addEventListener('keydown', e => {
  const bar = document.getElementById('topbar');
  if (e.key === 'Escape' && bar && bar.classList.contains('nav-open')) {
    DS.UI.toggleNav(false);
    bar.querySelector('.burger').focus();
  }
});
window.addEventListener('resize', () => {
  if (innerWidth > 600) DS.UI.toggleNav(false);
});
