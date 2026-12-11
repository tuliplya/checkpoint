/* Мастерская: свободное одевание с фильтрами и рисование своей одежды на canvas. */
(function () {
  const UI = DS.UI,
    T = DS.TEXT,
    $ = id => document.getElementById(id);
  document.getElementById('topbar').innerHTML = UI.topbar('atelier');
  const MAX_OWN = 10;
  const key = DS.Store.get('active', null),
    prof = DS.Profile.active();
  const loadOwn = () => (key ? DS.Store.get('custom_' + key, []) : []);
  DS.CUSTOM = loadOwn();

  // Вкладки
  document.querySelectorAll('[data-tab]').forEach(
    b =>
      (b.onclick = () => {
        document
          .querySelectorAll('[data-tab]')
          .forEach(x => x.classList.toggle('primary', x === b));
        $('tab-dress').classList.toggle('hidden', b.dataset.tab !== 'dress');
        $('tab-draw').classList.toggle('hidden', b.dataset.tab !== 'draw');
      })
  );

  // ===== Одевание =====
  const opt = (obj, all) =>
    `<option value="">${all}</option>` +
    Object.entries(obj)
      .map(([k, v]) => `<option value="${k}">${v}</option>`)
      .join('');
  $('tab-dress').innerHTML = `<div class="at-grid">
    <aside class="panel filters">
      <h3>Кукла</h3><div class="dolls-pick" id="dolls"></div>
      <details class="f-box" id="fBox" open><summary><h3>Фильтры</h3></summary><div class="f-body">
      <label>Категория<select id="fCat">${opt(T.categories, 'Все категории')}</select></label>
      <label>Цвет<select id="fColor"><option value="">Все цвета</option>${DS.PALETTE.map(p => `<option value="${p.key}">${p.name}</option>`).join('')}</select></label>
      <label>Сезон<select id="fSeason">${opt(T.seasons, 'Любой сезон')}</select></label>
      <label>Стиль<select id="fStyle">${opt(T.styles, 'Любой стиль')}</select></label>
      <button class="btn small" id="fReset">Сбросить фильтры</button></div></details>
    </aside>
    <section class="stage-col"><div id="stage" style="display:flex;justify-content:center"></div>
      <div class="season-warn hidden" id="warn">Вещи из разных сезонов: летнее с зимним не сочетается.</div>
      <div class="stage-btns"><button class="btn small" id="undress">Снять всё</button><button class="btn small primary" id="png">Скачать образ (PNG)</button></div>
      <div class="keys" id="hint">Перетащите вещь на куклу. Двойной клик по вещи на кукле снимает её.</div></section>
    <aside class="panel at-right"><div class="coll-tabs"><button class="w-tab active" data-c="main">Коллекция</button><button class="w-tab" data-c="own">Мои вещи</button></div><div id="ward" style="flex:1;min-height:0;display:flex;flex-direction:column"></div></aside>
  </div>`;

  // Телефон: фильтры свёрнуты, чтобы кукла и гардероб помещались на экране; на широком экране всегда открыты
  const narrow = matchMedia('(max-width: 600px)');
  $('fBox').open = !narrow.matches;
  $('fBox')
    .querySelector('summary')
    .addEventListener('click', e => {
      if (!narrow.matches) e.preventDefault();
    });
  if (matchMedia('(pointer: coarse)').matches)
    $('hint').textContent =
      'Нажмите на вещь или перетащите её на куклу. Чтобы снять вещь, утащите её с куклы.';

  let coll = 'main';
  const doll = new DS.Dressup($('stage'), {
    dollId: DS.DOLLS[0].id,
    dragOff: true,
    onChange: changed
  });
  const ward = new DS.Wardrobe($('ward'), [], {
    dropTarget: () => doll.el,
    onDrop: it => doll.wear(it),
    onClick: null,
    showInfo: true
  });
  function changed(ev) {
    ward.markWorn(doll.ids());
    const items = doll.items(),
      bad = items.length > 1 && !DS.Rules.seasonOk(items);
    if (bad && ev && ev.type === 'wear' && $('warn').classList.contains('hidden'))
      UI.toast('Осторожно: вещи из разных сезонов', 'warn');
    $('warn').classList.toggle('hidden', !bad);
  }
  DS.DOLLS.forEach((d, i) => {
    const b = UI.el('button', i ? '' : 'active');
    b.title = d.name;
    b.appendChild(DS.avatar(d.id, 50));
    b.onclick = () => {
      doll.setDoll(d.id);
      document
        .querySelectorAll('#dolls button')
        .forEach(x => x.classList.toggle('active', x === b));
    };
    $('dolls').appendChild(b);
  });
  function filtered() {
    const f = {
      cat: $('fCat').value,
      color: $('fColor').value,
      season: $('fSeason').value,
      style: $('fStyle').value
    };
    return (coll === 'main' ? DS.CATALOG : DS.CUSTOM).filter(
      i =>
        (!f.cat || i.cat === f.cat) &&
        (!f.color || i.color === f.color) &&
        (!f.season || i.seasons.includes(f.season)) &&
        (!f.style || i.styles.includes(f.style))
    );
  }
  function refresh() {
    ward.setItems(filtered());
    if (coll === 'own') {
      if (!key)
        ward.list.innerHTML =
          '<div class="w-empty">Войдите в игру на главной странице, чтобы сохранять свои вещи.</div>';
      else if (!DS.CUSTOM.length)
        ward.list.innerHTML =
          '<div class="w-empty">Своих вещей пока нет. Нарисуйте их во вкладке «Рисование одежды».</div>';
      ward.list.querySelectorAll('.w-card').forEach(card => {
        const del = UI.el('button', 'del', 'удалить');
        del.onpointerdown = e => e.stopPropagation();
        del.onclick = async e => {
          e.stopPropagation();
          if (!(await UI.confirm('Удалить эту вещь из «Моих вещей»?', 'Удалить'))) return;
          DS.CUSTOM = DS.CUSTOM.filter(i => i.id !== card.dataset.id);
          DS.Store.set('custom_' + key, DS.CUSTOM);
          const worn = doll.items().find(i => i.id === card.dataset.id);
          if (worn) doll.remove(worn.cat);
          refresh();
        };
        card.appendChild(del);
      });
    }
  }
  ['fCat', 'fColor', 'fSeason', 'fStyle'].forEach(id => ($(id).onchange = refresh));
  $('fReset').onclick = () => {
    ['fCat', 'fColor', 'fSeason', 'fStyle'].forEach(id => ($(id).value = ''));
    refresh();
  };
  document.querySelectorAll('[data-c]').forEach(
    b =>
      (b.onclick = () => {
        coll = b.dataset.c;
        document.querySelectorAll('[data-c]').forEach(x => x.classList.toggle('active', x === b));
        refresh();
      })
  );
  $('undress').onclick = () => {
    doll.clear();
    changed();
  };
  refresh();

  // Скачивание образа: рисуем слои на canvas из встроенных data URL (так работает и при запуске с диска)
  const loadImg = src =>
    new Promise((res, rej) => {
      const im = new Image();
      im.onload = () => res(im);
      im.onerror = rej;
      im.src = DS.IMAGES[src] || src;
    });
  function clipPath(ctx, clip) {
    const pts = clip
      .replace(/^polygon\(|\)$/g, '')
      .split(',')
      .map(p =>
        p
          .trim()
          .split(/\s+/)
          .map(v => parseFloat(v) / 100)
      );
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x * 600, y * 1200) : ctx.moveTo(x * 600, y * 1200)));
    ctx.closePath();
    ctx.clip();
  }
  $('png').onclick = async () => {
    try {
      const cv = document.createElement('canvas');
      cv.width = 600;
      cv.height = 1200;
      const ctx = cv.getContext('2d');
      ctx.drawImage(await loadImg(DS.DOLLS.find(d => d.id === doll.dollId).img), 0, 0);
      const w = doll.worn,
        clip = w.outerwear && w.outerwear.clip;
      for (const c of ['bottom', 'top', 'dress', 'outerwear']) {
        if (!w[c]) continue;
        ctx.save();
        if (clip && (c === 'top' || c === 'dress')) clipPath(ctx, clip);
        ctx.drawImage(await loadImg(w[c].img), 0, 0, 600, 1200);
        ctx.restore();
      }
      const a = document.createElement('a');
      a.download = 'dear-stylist-obraz.png';
      a.href = cv.toDataURL('image/png');
      a.click();
      UI.toast('Образ сохранён в загрузки', 'ok');
    } catch (e) {
      console.error(e);
      UI.toast('Не получилось сохранить картинку', 'err');
    }
  };

  // ===== Рисование =====
  const chk = (name, obj, type = 'checkbox') =>
    Object.entries(obj)
      .map(([k, v]) => `<label><input type="${type}" name="${name}" value="${k}">${v}</label>`)
      .join('');
  $('tab-draw').innerHTML = `<div class="at-grid">
    <aside class="panel tools">
      <h3>Инструменты</h3>
      <div class="row"><button class="btn small tool-btn active" id="tBrush">Кисть</button><button class="btn small tool-btn" id="tEraser">Ластик</button></div>
      <label class="size-row">Размер: <span id="sizeVal">14</span><input type="range" id="size" min="2" max="60" value="14"></label>
      <div class="row"><input type="color" id="picker" value="#B5677D" title="Любой цвет"><span class="count">или цвет палитры:</span></div>
      <div class="swatches" id="sw"></div>
      <label class="row" style="font-size:13px"><input type="checkbox" id="showDoll" checked>Показывать куклу</label>
      <div class="row"><button class="btn small" id="undo">Отменить</button><button class="btn small" id="clearC">Очистить</button></div>
      <div class="dolls-pick" id="dolls2"></div>
    </aside>
    <section class="stage-col"><div class="draw-stage" id="drawStage"><img id="ghost" alt=""><canvas id="cv" width="600" height="1200"></canvas></div>
      <div class="keys">Рисуйте прямо поверх куклы, чтобы вещь села по фигуре.</div></section>
    <aside class="panel form">
      <h3>Новая вещь</h3>
      ${key ? '' : '<p class="season-warn">Чтобы сохранить вещь в «Мои вещи», войдите в игру на главной странице. Скачать PNG можно и без входа.</p>'}
      <label class="f">Название<input type="text" id="iName" maxlength="40" placeholder="Например, мятная юбка"></label>
      <label class="f">Категория<select id="iCat">${Object.entries(T.categories)
        .map(([k, v]) => `<option value="${k}">${v}</option>`)
        .join('')}</select></label>
      <label class="f">Цвет<select id="iColor">${DS.PALETTE.map(p => `<option value="${p.key}">${p.name}</option>`).join('')}</select></label>
      <div class="f" style="font-size:12.5px;font-weight:600;color:var(--muted)">Сезон<div class="checks">${chk('season', T.seasons)}</div></div>
      <div class="f" style="font-size:12.5px;font-weight:600;color:var(--muted)">Стиль<div class="checks">${chk('style', T.styles)}</div></div>
      <div class="err" id="iErr"></div>
      <div class="row" style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" id="save">Сохранить в «Мои вещи»</button><button class="btn" id="dl">Скачать PNG</button></div>
      <div class="count" id="count"></div>
    </aside></div>`;

  const cv = $('cv'),
    ctx = cv.getContext('2d');
  let color = '#B5677D',
    size = 14,
    eraser = false,
    drawing = false,
    lastP = null;
  const undo = [];
  const setDoll2 = id => {
    $('ghost').src = DS.DOLLS.find(d => d.id === id).img;
  };
  setDoll2(DS.DOLLS[0].id);
  DS.DOLLS.forEach((d, i) => {
    const b = UI.el('button', i ? '' : 'active');
    b.title = d.name;
    b.appendChild(DS.avatar(d.id, 40));
    b.onclick = () => {
      setDoll2(d.id);
      document
        .querySelectorAll('#dolls2 button')
        .forEach(x => x.classList.toggle('active', x === b));
    };
    $('dolls2').appendChild(b);
  });
  DS.PALETTE.forEach(p => {
    const b = UI.el('button');
    b.style.background = p.hex;
    b.title = p.name;
    b.onclick = () => {
      color = p.hex;
      $('picker').value = p.hex;
      $('iColor').value = p.key;
      document.querySelectorAll('#sw button').forEach(x => x.classList.toggle('active', x === b));
      setTool(false);
    };
    $('sw').appendChild(b);
  });
  $('picker').oninput = e => {
    color = e.target.value;
    document.querySelectorAll('#sw button').forEach(x => x.classList.remove('active'));
    setTool(false);
  };
  $('size').oninput = e => {
    size = +e.target.value;
    $('sizeVal').textContent = size;
  };
  const setTool = er => {
    eraser = er;
    $('tBrush').classList.toggle('active', !er);
    $('tEraser').classList.toggle('active', er);
  };
  $('tBrush').onclick = () => setTool(false);
  $('tEraser').onclick = () => setTool(true);
  $('showDoll').onchange = e => ($('ghost').style.visibility = e.target.checked ? '' : 'hidden');
  const pos = e => {
    const r = cv.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * 600,
      y: ((e.clientY - r.top) / r.height) * 1200
    };
  };
  const stroke = (a, b) => {
    ctx.globalCompositeOperation = eraser ? 'destination-out' : 'source-over';
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = size;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  };
  cv.addEventListener('pointerdown', e => {
    cv.setPointerCapture(e.pointerId);
    drawing = true;
    lastP = pos(e);
    undo.push(ctx.getImageData(0, 0, 600, 1200));
    if (undo.length > 15) undo.shift();
    stroke(lastP, { x: lastP.x + 0.1, y: lastP.y + 0.1 });
  });
  cv.addEventListener('pointermove', e => {
    if (!drawing) return;
    const p = pos(e);
    stroke(lastP, p);
    lastP = p;
  });
  ['pointerup', 'pointercancel'].forEach(t => cv.addEventListener(t, () => (drawing = false)));
  $('undo').onclick = () => {
    const d = undo.pop();
    if (d) ctx.putImageData(d, 0, 0);
  };
  $('clearC').onclick = async () => {
    if (await UI.confirm('Очистить холст?', 'Очистить')) {
      undo.push(ctx.getImageData(0, 0, 600, 1200));
      ctx.clearRect(0, 0, 600, 1200);
    }
  };

  // Рамка нарисованного (по прозрачности) — для миниатюр и двойного клика по кукле
  function bbox() {
    const d = ctx.getImageData(0, 0, 600, 1200).data;
    let x0 = 600,
      y0 = 1200,
      x1 = -1,
      y1 = -1;
    for (let y = 0; y < 1200; y += 2)
      for (let x = 0; x < 600; x += 2)
        if (d[(y * 600 + x) * 4 + 3] > 20) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
    return x1 < 0
      ? null
      : [Math.max(0, x0 - 2), Math.max(0, y0 - 2), Math.min(600, x1 + 2), Math.min(1200, y1 + 2)];
  }
  const vals = name =>
    [...document.querySelectorAll(`input[name=${name}]:checked`)].map(i => i.value);
  const count = () =>
    ($('count').textContent = key ? `Сохранено вещей: ${DS.CUSTOM.length} из ${MAX_OWN}` : '');
  count();
  $('save').onclick = () => {
    const err = $('iErr');
    err.textContent = '';
    if (!key) return (err.textContent = 'Сначала войдите в игру на главной странице.');
    const name = $('iName').value.trim(),
      seasons = vals('season'),
      styles = vals('style'),
      bb = bbox();
    if (!bb) return (err.textContent = 'Холст пустой: нарисуйте вещь.');
    if (!name) return (err.textContent = 'Введите название вещи.');
    if (!seasons.length) return (err.textContent = 'Отметьте хотя бы один сезон.');
    if (!styles.length) return (err.textContent = 'Отметьте хотя бы один стиль.');
    if (DS.CUSTOM.length >= MAX_OWN)
      return (err.textContent = `Можно хранить не больше ${MAX_OWN} вещей. Удалите какую-нибудь в «Моих вещах».`);
    const webp = cv.toDataURL('image/webp', 0.85),
      img = webp.startsWith('data:image/webp') ? webp : cv.toDataURL('image/png');
    const item = {
      id: 'U' + Date.now(),
      cat: $('iCat').value,
      group: 'custom',
      name,
      color: $('iColor').value,
      seasons,
      styles,
      img,
      bbox: bb,
      own: true
    };
    const next = DS.CUSTOM.concat(item);
    if (!DS.Store.set('custom_' + key, next))
      return (err.textContent = 'В браузере не хватает места. Удалите старые вещи.');
    DS.CUSTOM = next;
    count();
    UI.toast('Вещь сохранена в «Мои вещи»', 'ok');
    ctx.clearRect(0, 0, 600, 1200);
    undo.length = 0;
    $('iName').value = '';
    if (coll === 'own') refresh();
  };
  $('dl').onclick = () => {
    if (!bbox()) return UI.toast('Холст пустой', 'warn');
    const a = document.createElement('a');
    a.download = ($('iName').value.trim() || 'moya-veshch') + '.png';
    a.href = cv.toDataURL('image/png');
    a.click();
  };
})();
