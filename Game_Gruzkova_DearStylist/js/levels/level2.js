/* Уровень 2 «Модная память»: эскиз на несколько секунд, занавес, повторить образ по памяти. */
DS.Levels[2] = {
  start(G, r) {
    const UI = DS.UI,
      L = DS.Gen.LEVELS[2],
      data = DS.Gen.sketchRound(r);
    let phase = 'memo';

    // Слева: подсказки по фазам
    const info = UI.el(
      'div',
      'panel',
      `<h3>Эскиз модельера</h3><p>Запомните, во что одета модель: <b>${data.sketch.length}</b> ${data.sketch.length === 1 ? 'вещь' : 'вещи'}.
      Эскиз исчезнет через ${L.memo[r]} с.</p>`
    );
    G.left.appendChild(info);

    // В центре: кукла, поверх неё эскиз и занавес
    const box = UI.el('div', 'stage-box memo-wrap');
    G.center.appendChild(box);
    const doll = new DS.Dressup(box, {
      dollId: data.dollId,
      onChange: () => ward.markWorn(doll.ids())
    });
    doll.locked = true;
    const sk = UI.el('div', 'sketch-paper', '<h3>Эскиз</h3>');
    const skDoll = new DS.Dressup(sk, { dollId: data.dollId, removable: false });
    skDoll.el.classList.add('sketch-look');
    data.sketch.forEach(i => skDoll.wear(i));
    const curt = UI.el('div', 'curtains', '<div class="c l"></div><div class="c r"></div>');
    box.append(curt, sk);
    const btn = UI.el('button', 'btn primary', 'Образ готов');
    btn.disabled = true;
    G.center.appendChild(btn);

    // Справа: гардероб под занавесом
    G.right.appendChild(UI.el('h3', '', 'Гардероб'));
    const wbox = UI.el('div', 'memo-wrap');
    wbox.style.cssText = 'flex:1;min-height:0;display:flex;flex-direction:column';
    G.right.appendChild(wbox);
    const ward = new DS.Wardrobe(wbox, data.items, {
      onClick: it => !G.paused && phase === 'play' && doll.wear(it)
    });
    ward.locked = true;
    const curt2 = UI.el('div', 'curtains', '<div class="c l"></div><div class="c r"></div>');
    wbox.appendChild(curt2);

    // Фаза игры: эскиз исчезает, занавес открывается
    const play = () => {
      phase = 'play';
      sk.classList.add('gone');
      curt.classList.add('open');
      curt2.classList.add('open');
      doll.locked = false;
      ward.locked = false;
      btn.disabled = false;
      info.innerHTML = `<h3>Повторите эскиз</h3><p>Клик по вещи в гардеробе надевает её, двойной клик по кукле снимает.</p><p>Нужно вещей: <b>${data.sketch.length}</b>. Лишние стоят по 10 баллов.</p>`;
      G.startTimer(L.time[r], () => check(0));
    };
    G.startTimer(L.memo[r], play, true);

    // Одна проверка: сравнение по ID вещей
    const check = left => {
      if (phase !== 'play') return;
      phase = 'done';
      const want = new Set(data.sketch.map(i => i.id)),
        worn = doll.items();
      const match = worn.filter(i => want.has(i.id)).length,
        extra = worn.length - match,
        pen = extra * DS.Score.PENALTY;
      const ok = match === want.size;
      const score = ok
        ? DS.Score.success(2, left, pen)
        : DS.Score.partial(2, match / want.size, false, pen);
      const node = UI.el('div', 'cmp');
      [
        ['Эскиз', data.sketch, true],
        ['Ваш образ', worn, false]
      ].forEach(([t, items, s]) => {
        const col = UI.el('div', 'col', t);
        const d = new DS.Dressup(col, { dollId: data.dollId, removable: false });
        if (s) d.el.classList.add('sketch-look');
        items.forEach(i => d.wear(i));
        node.appendChild(col);
      });
      G.finishRound({
        ok,
        score,
        node,
        title: ok ? 'Точно как на эскизе!' : left > 0 ? 'Не совсем похоже' : 'Время вышло',
        lines: [
          ['Совпало вещей', `${match} из ${want.size}`],
          ['Лишние вещи', extra ? `${extra} × −10` : 'нет'],
          ['Оставшееся время', ok ? '+' + Math.ceil(left) : '—']
        ]
      });
    };
    btn.onclick = () => !G.paused && G.active && check(G.timer.left);

    return {
      hint() {
        if (phase === 'memo') {
          G.timer.stop();
          play();
        }
        doll.clear();
        data.sketch.forEach(i => doll.wear(i));
      },
      stop() {
        btn.disabled = true;
        ward.locked = true;
        doll.locked = true;
      }
    };
  }
};
