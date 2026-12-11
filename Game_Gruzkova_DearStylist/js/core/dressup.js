/* Одевание куклы: слои, замена вещей, снятие, перетаскивание, гардероб. */
window.DS = window.DS || {};
DS.CATS = ['top', 'bottom', 'dress', 'outerwear'];
// Порядок слоёв: кукла(1) → низ(2) → верх/платье(3) → верхняя одежда(4)
DS.LAYER_Z = { bottom: 2, top: 3, dress: 3, outerwear: 4 };

DS.Dressup = class {
  constructor(host, opts = {}) {
    this.opts = opts;
    this.worn = {};
    this.el = DS.UI.el('div', 'doll-stage');
    this.dollImg = DS.UI.el('img', 'layer doll');
    this.dollImg.alt = 'Кукла';
    this.dollImg.draggable = false;
    this.el.appendChild(this.dollImg);
    this.layers = {};
    DS.CATS.forEach(c => {
      const img = DS.UI.el('img', 'layer cloth hidden');
      img.draggable = false;
      img.alt = '';
      img.style.zIndex = DS.LAYER_Z[c];
      this.layers[c] = img;
      this.el.appendChild(img);
    });
    host.appendChild(this.el);
    this.setDoll(opts.dollId || DS.DOLLS[0].id);
    if (opts.removable !== false) this.bindRemove();
  }
  setDoll(id) {
    this.dollId = id;
    this.dollImg.src = DS.DOLLS.find(d => d.id === id).img;
  }

  // Надеть вещь. Возвращает список снятых вещей (заменённые)
  wear(item) {
    const off = [];
    const drop = c => {
      if (this.worn[c]) {
        off.push(this.worn[c]);
        delete this.worn[c];
      }
    };
    if (item.cat === 'dress') {
      drop('top');
      drop('bottom');
    }
    if (item.cat === 'top' || item.cat === 'bottom') drop('dress');
    drop(item.cat);
    this.worn[item.cat] = item;
    this.render(item.cat);
    if (this.opts.onChange) this.opts.onChange({ type: 'wear', item, off });
    return off;
  }
  remove(cat) {
    const it = this.worn[cat];
    if (!it) return null;
    delete this.worn[cat];
    this.render();
    if (this.opts.onChange) this.opts.onChange({ type: 'remove', item: it, off: [it] });
    return it;
  }
  clear() {
    const all = this.items();
    this.worn = {};
    this.render();
    return all;
  }
  items() {
    return DS.CATS.map(c => this.worn[c]).filter(Boolean);
  }
  ids() {
    return this.items().map(i => i.id);
  }

  render(popCat) {
    DS.CATS.forEach(c => {
      const img = this.layers[c],
        it = this.worn[c];
      if (!it) {
        img.classList.add('hidden');
        img.removeAttribute('src');
        return;
      }
      img.src = it.img;
      img.classList.remove('hidden');
      if (c === popCat) {
        img.classList.remove('pop');
        void img.offsetWidth;
        img.classList.add('pop');
      }
    });
    // Под верхней одеждой видно только то, что выглядывает у горловины и ниже подола
    const clip = this.worn.outerwear && this.worn.outerwear.clip;
    ['top', 'dress'].forEach(c => (this.layers[c].style.clipPath = clip || ''));
  }

  // Какая надетая вещь под курсором (по заранее посчитанным рамкам, сверху вниз)
  hitTest(clientX, clientY) {
    const r = this.el.getBoundingClientRect();
    const x = ((clientX - r.left) / r.width) * 600,
      y = ((clientY - r.top) / r.height) * 1200;
    for (const c of ['outerwear', 'top', 'dress', 'bottom']) {
      const it = this.worn[c];
      if (!it) continue;
      const [x0, y0, x1, y1] = it.bbox || [0, 0, 600, 1200];
      if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return c;
    }
    return null;
  }

  // Двойной клик снимает вещь; перетаскивание вещи с куклы наружу тоже снимает
  bindRemove() {
    this.el.addEventListener('dblclick', e => {
      if (this.locked) return;
      const c = this.hitTest(e.clientX, e.clientY);
      if (c) this.remove(c);
    });
    if (this.opts.dragOff)
      this.el.addEventListener('pointerdown', e => {
        if (this.locked || e.button !== 0) return;
        const c = this.hitTest(e.clientX, e.clientY);
        if (!c) return;
        const item = this.worn[c];
        DS.Drag.start(e, item, {
          targets: [],
          onDrop: (target, inside) => {
            if (!inside) this.remove(c);
          },
          stage: this.el
        });
      });
  }
};

/* Перетаскивание указателем (мышь и палец). Перенос начинается, только если указатель сдвинулся на 6px,
   поэтому обычный и двойной клик работают как раньше. */
DS.Drag = {
  start(e, item, { targets = [], onDrop, stage, onTap }) {
    const sx = e.clientX,
      sy = e.clientY;
    let ghost = null,
      over = null;
    const find = (x, y) =>
      targets.find(t => {
        const r = t.getBoundingClientRect();
        return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
      }) || null;
    const move = ev => {
      if (!ghost) {
        if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return;
        ghost = DS.UI.thumb(item, 90, 120);
        ghost.classList.add('drag-ghost');
        document.body.appendChild(ghost);
        document.body.classList.add('dragging');
      }
      ghost.style.left = ev.clientX - 45 + 'px';
      ghost.style.top = ev.clientY - 60 + 'px';
      const t = find(ev.clientX, ev.clientY);
      if (t !== over) {
        if (over) over.classList.remove('drop-hover');
        if (t) t.classList.add('drop-hover');
        over = t;
      }
    };
    const stop = () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      document.removeEventListener('pointercancel', cancel);
    };
    // Палец начал прокрутку списка: перенос отменяется
    const cancel = () => {
      stop();
      if (ghost) {
        ghost.remove();
        document.body.classList.remove('dragging');
        if (over) over.classList.remove('drop-hover');
      }
    };
    const up = ev => {
      stop();
      // На сенсорном экране короткое касание вещи надевает её (мышью по-прежнему только перетаскивание)
      if (!ghost) {
        if (onTap && ev.pointerType !== 'mouse') onTap();
        return;
      }
      ghost.remove();
      document.body.classList.remove('dragging');
      if (over) over.classList.remove('drop-hover');
      let inside = false;
      if (stage) {
        const r = stage.getBoundingClientRect();
        inside =
          ev.clientX >= r.left &&
          ev.clientX <= r.right &&
          ev.clientY >= r.top &&
          ev.clientY <= r.bottom;
      }
      onDrop(find(ev.clientX, ev.clientY), inside);
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
    document.addEventListener('pointercancel', cancel);
  }
};

/* Гардероб: вкладки по категориям и карточки вещей. Создаётся динамически из списка вещей. */
DS.Wardrobe = class {
  constructor(host, items, opts = {}) {
    this.host = host;
    this.opts = opts;
    this.tab = 'all';
    this.items = items;
    this.el = DS.UI.el('div', 'wardrobe');
    this.tabs = DS.UI.el('div', 'w-tabs');
    this.list = DS.UI.el('div', 'w-list');
    this.el.append(this.tabs, this.list);
    host.appendChild(this.el);
    this.render();
  }
  setItems(items) {
    this.items = items;
    this.render();
  }
  markWorn(ids) {
    this.list
      .querySelectorAll('.w-card')
      .forEach(c => c.classList.toggle('worn', ids.includes(c.dataset.id)));
    this.wornIds = ids;
  }
  render() {
    const T = DS.TEXT,
      present = new Set(this.items.map(i => i.cat));
    const tabs = [['all', 'Все']].concat(
      DS.CATS.filter(c => present.has(c)).map(c => [
        c,
        { top: 'Верх', bottom: 'Низ', dress: 'Платья', outerwear: 'Верхняя' }[c]
      ])
    );
    if (!tabs.find(t => t[0] === this.tab)) this.tab = 'all';
    this.tabs.innerHTML = '';
    tabs.forEach(([k, name]) => {
      const b = DS.UI.el('button', 'w-tab' + (k === this.tab ? ' active' : ''), name);
      b.onclick = () => {
        this.tab = k;
        this.render();
      };
      this.tabs.appendChild(b);
    });
    this.list.innerHTML = '';
    const shown = this.items.filter(i => this.tab === 'all' || i.cat === this.tab);
    shown.forEach((it, idx) => {
      const card = DS.UI.el('div', 'w-card');
      card.dataset.id = it.id;
      // характеристики (цвет, сезон, стиль) показываются только в мастерской: в игре их нужно угадать по логике
      if (this.opts.showInfo) card.title = DS.UI.itemTitle(it);
      card.style.animationDelay = idx * 0.03 + 's';
      card.appendChild(DS.UI.thumb(it, 84, 96));
      const col = DS.PALETTE.find(p => p.key === it.color);
      // название вещи — тоже подсказка, поэтому в уровнях карточка показывает только картинку
      if (this.opts.showInfo)
        card.appendChild(
          DS.UI.el(
            'div',
            'w-name',
            `<i class="sw" style="background:${col ? col.hex : it.color}"></i>` + DS.UI.esc(it.name)
          )
        );
      if (this.opts.onClick)
        card.addEventListener('click', () => !this.locked && this.opts.onClick(it, card));
      if (this.opts.dropTarget)
        card.addEventListener('pointerdown', e => {
          if (this.locked || e.button !== 0) return;
          e.preventDefault();
          DS.Drag.start(e, it, {
            targets: [this.opts.dropTarget()],
            onDrop: t => t && this.opts.onDrop(it),
            onTap: () => this.opts.onDrop(it)
          });
        });
      this.list.appendChild(card);
    });
    if (!shown.length) this.list.innerHTML = '<div class="w-empty">Здесь пока пусто</div>';
    if (this.wornIds) this.markWorn(this.wornIds);
  }
};
