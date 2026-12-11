/* Уровень 3 «Модный марафон»: вещи едут по рейлу справа налево, рамка ловит их пробелом. */
DS.Levels[3] = {
  start(G, r) {
    const UI = DS.UI,
      R = DS.Rules,
      L = DS.Gen.LEVELS[3];
    const data = DS.Gen.condRound(3, r, 1),
      speed = L.speed[r];
    const CW = 100,
      GAP = 26,
      FW = 132,
      FRAME_SPEED = 520;
    let running = true;

    // Слева: условия, которые отмечаются по ходу игры
    const panel = UI.el('div', 'panel');
    panel.innerHTML = `<div class="client"></div><h3 style="margin-top:8px">Образ для выхода</h3><ul class="conds"></ul>
      <p style="font-size:13px;color:var(--muted);margin:10px 0 0">А ещё образ должен быть полным и одного сезона.</p>
`;
    panel
      .querySelector('.client')
      .append(
        DS.avatar(data.dollId),
        UI.el(
          'span',
          '',
          `Модель <b>${DS.DOLLS.find(d => d.id === data.dollId).name}</b> ждёт выхода на подиум`
        )
      );
    const list = panel.querySelector('.conds');
    const condEls = data.conds.map(c => {
      const li = UI.el('li', '', R.text(c));
      list.appendChild(li);
      return li;
    });
    const extra = [UI.el('li', '', 'Полный образ'), UI.el('li', '', 'Один сезон')];
    extra.forEach(li => list.appendChild(li));
    G.left.appendChild(panel);

    // Справа вместо гардероба — управление (вещи едут по рейлу внизу)
    G.right.innerHTML = `<h3>Управление</h3><ul class="intro-controls keys" style="font-size:14px">
      <li><kbd>←</kbd> <kbd>→</kbd> двигают рамку</li><li><kbd>Пробел</kbd> ловит вещь в рамке</li>
      <li><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> <kbd>4</kbd> снимают верх, низ, платье, верхнюю одежду</li>
      <li>Двойной клик по вещи на кукле тоже снимает её</li><li>Неподходящая вещь: −10 баллов</li></ul>`;
    const box = UI.el('div', 'stage-box');
    G.center.appendChild(box);
    const doll = new DS.Dressup(box, {
      dollId: data.dollId,
      onChange: ev => {
        ev.off.forEach(backToRail);
        update();
      }
    });

    // Рейл
    G.bottom.classList.remove('hidden');
    const rail = UI.el('div', 'rail'),
      frame = UI.el('div', 'rail-frame');
    rail.appendChild(frame);
    const ctr = UI.el('div', 'rail-controls');
    const mk = (t, fn) => {
      const b = UI.el('button', 'btn small', t);
      b.onpointerdown = e => {
        e.preventDefault();
        fn(true);
      };
      b.onpointerup = b.onpointerleave = () => fn(false);
      return b;
    };
    ctr.append(
      mk('◀', v => (keys.left = v)),
      (() => {
        const b = UI.el('button', 'btn small primary', 'Поймать');
        b.onclick = () => catchItem();
        return b;
      })(),
      mk('▶', v => (keys.right = v))
    );
    G.bottom.append(rail, ctr);
    const railW = () => rail.clientWidth;
    let fx = (railW() - FW) / 2;

    // Карточки на рейле: очередь по кругу
    const cards = [];
    const spacing = () => Math.max(CW + GAP, (railW() + CW) / Math.max(1, cards.length));
    const makeCard = (item, x) => {
      const el = UI.el('div', 'rail-card', DS.ICONS.hanger);
      el.appendChild(UI.thumb(item, CW, 96));
      rail.appendChild(el);
      const c = { item, el, x };
      cards.push(c);
      place(c);
      return c;
    };
    const place = c => {
      c.el.style.transform = `translateX(${c.x}px)`;
    };
    const rightmost = () => cards.reduce((m, c) => Math.max(m, c.x), -Infinity);
    data.items.forEach((it, i) =>
      makeCard(it, 30 + i * Math.max(CW + GAP, (railW() + CW) / data.items.length))
    );
    function backToRail(item) {
      if (!cards.some(c => c.item.id === item.id))
        makeCard(item, Math.max(rightmost() + CW + GAP, railW()));
    }

    function update() {
      const items = doll.items(),
        ev = R.evaluate(items, data.conds);
      ev.results.forEach((x, i) => condEls[i].classList.toggle('ok', x.ok && items.length > 0));
      extra[0].classList.toggle('ok', ev.complete);
      extra[1].classList.toggle('ok', items.length > 0 && ev.seasonOk);
      if (ev.done && G.active) win(G.timer.left);
    }

    function catchItem() {
      if (!running || G.paused) return;
      frame.classList.remove('catch');
      void frame.offsetWidth;
      frame.classList.add('catch');
      const center = fx + FW / 2;
      let best = null,
        bd = Infinity;
      cards.forEach(c => {
        const d = Math.abs(c.x + CW / 2 - center);
        if (d < bd) {
          bd = d;
          best = c;
        }
      });
      if (!best || bd > FW / 2) return;
      const bad = R.violation(best.item, data.conds);
      if (bad) {
        G.addPenalty('не подходит («' + R.text(bad).toLowerCase() + '»)');
        best.el.classList.remove('bad');
        void best.el.offsetWidth;
        best.el.classList.add('bad');
        return;
      }
      cards.splice(cards.indexOf(best), 1);
      best.el.remove();
      doll.wear(best.item);
    }

    // Клавиши
    const keys = { left: false, right: false };
    const onKey = e => {
      if (document.querySelector('.modal-back') || G.paused || !running) return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        keys[e.key === 'ArrowLeft' ? 'left' : 'right'] = e.type === 'keydown';
      }
      if (e.type !== 'keydown') return;
      if (e.code === 'Space') {
        e.preventDefault();
        if (!e.repeat) catchItem();
      }
      const n = ['1', '2', '3', '4'].indexOf(e.key);
      if (n >= 0) doll.remove(DS.CATS[n]);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('keyup', onKey);

    // Анимация движения (requestAnimationFrame)
    let last = performance.now(),
      raf;
    const loop = now => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (running && !G.paused) {
        cards.forEach(c => {
          c.x -= speed * dt;
        });
        cards.forEach(c => {
          if (c.x < -CW - 4) c.x = Math.max(rightmost() + spacing(), railW());
        });
        cards.forEach(place);
        fx = Math.max(
          0,
          Math.min(
            railW() - FW,
            fx + ((keys.right ? 1 : 0) - (keys.left ? 1 : 0)) * FRAME_SPEED * dt
          )
        );
        frame.style.left = fx + 'px';
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    update();

    function win(left) {
      doll.el.classList.add('ok-glow');
      G.finishRound({
        ok: true,
        score: DS.Score.success(3, left, G.penalty),
        title: 'Модель вышла на подиум!',
        lines: [
          ['За образ', '+200'],
          ['Оставшееся время', '+' + Math.ceil(left)],
          ['Штрафы', '−' + G.penalty]
        ]
      });
    }
    G.startTimer(L.time[r], () => {
      const items = doll.items(),
        ev = R.evaluate(items, data.conds),
        pen = G.penalty;
      const frac = items.length ? ev.okCount / data.conds.length : 0,
        capped = !ev.complete || !ev.seasonOk;
      const score = DS.Score.partial(3, frac, capped, pen);
      G.finishRound({
        ok: false,
        score,
        title: 'Время вышло',
        html: `<ul style="color:var(--err);font-size:13.5px">${ev.problems.map(p => `<li>${p}</li>`).join('')}</ul>`,
        lines: [
          ['Выполнено условий', `${ev.okCount} из ${data.conds.length}`],
          [
            'Частичные баллы' + (capped ? ' (не больше половины)' : ''),
            '+' + Math.max(0, score + pen)
          ],
          ['Штрафы', '−' + pen]
        ]
      });
    });

    return {
      hint() {
        const s = data.solutions[0];
        doll.clear().forEach(backToRail);
        s.forEach(i => {
          const c = cards.find(c => c.item.id === i.id);
          if (c) {
            cards.splice(cards.indexOf(c), 1);
            c.el.remove();
          }
        });
        s.forEach(i => doll.wear(i));
      },
      stop() {
        running = false;
        doll.locked = true;
      },
      destroy() {
        running = false;
        cancelAnimationFrame(raf);
        document.removeEventListener('keydown', onKey);
        document.removeEventListener('keyup', onKey);
      }
    };
  }
};
