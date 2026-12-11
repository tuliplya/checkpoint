/* Уровень 1 «Работа стилиста»: письмо с пожеланиями, перетаскивание вещей, проверка «Показать клиенту». */
window.DS = window.DS || {};
DS.Levels = DS.Levels || {};
// Аватар клиентки: лицо куклы в кружке. d.face = [x, y, сторона] — квадрат вокруг лица в координатах картинки 600×1200.
// Размер и сдвиг фона задаются в процентах, поэтому лицо остаётся по центру при любом размере кружка и рамке.
DS.avatar = (dollId, size = 52) => {
  const d = DS.DOLLS.find(x => x.id === dollId),
    [x, y, a] = d.face || [186, 48, 228];
  const el = DS.UI.el('div', 'thumb ava');
  Object.assign(el.style, {
    width: size + 'px',
    height: size + 'px',
    backgroundImage: `url("${d.img}")`,
    backgroundSize: `${(600 / a) * 100}% auto`,
    backgroundPosition: `${(x / (600 - a)) * 100}% ${(y / (1200 - a)) * 100}%`
  });
  return el;
};

DS.Levels[1] = {
  start(G, r) {
    const UI = DS.UI,
      R = DS.Rules,
      L = DS.Gen.LEVELS[1];
    const data = DS.Gen.condRound(1, r, 2),
      letter = DS.Gen.letter(data.conds, data.dollId);
    let changed = true;

    // Письмо и ответ клиентки
    const client = UI.el('div', 'client');
    client.append(
      DS.avatar(data.dollId),
      UI.el('span', '', `Письмо от клиентки <b>${letter.name}</b>`)
    );
    const paper = UI.el(
      'div',
      'letter',
      `<div>${letter.greeting}</div><div>${letter.body}</div><div class="sign">${letter.closing}<br>${letter.name}</div>`
    );
    const reply = UI.el('div', 'hidden');
    G.left.append(client, paper, reply);

    // Кукла и кнопка проверки
    const box = UI.el('div', 'stage-box');
    G.center.appendChild(box);
    const doll = new DS.Dressup(box, {
      dollId: data.dollId,
      dragOff: true,
      onChange: () => {
        changed = true;
        btn.disabled = false;
        ward.markWorn(doll.ids());
      }
    });
    const btn = UI.el('button', 'btn primary', 'Показать клиенту');
    G.center.appendChild(btn);

    // Гардероб
    G.right.appendChild(UI.el('h3', '', 'Гардероб'));
    const ward = new DS.Wardrobe(G.right, data.items, {
      dropTarget: () => doll.el,
      onDrop: it => !G.paused && doll.wear(it)
    });
    ward.markWorn([]);

    const result = (ok, left) => {
      const ev = R.evaluate(doll.items(), data.conds),
        pen = G.penalty;
      if (ok) {
        const score = DS.Score.success(1, left, pen);
        return G.finishRound({
          ok: true,
          score,
          title: 'Клиентка довольна!',
          lines: [
            ['За образ', '+100'],
            ['Оставшееся время', '+' + Math.ceil(left)],
            ['Штрафы', '−' + pen]
          ]
        });
      }
      const frac = doll.items().length ? ev.okCount / data.conds.length : 0,
        capped = !ev.complete || !ev.seasonOk;
      const score = DS.Score.partial(1, frac, capped, pen);
      G.finishRound({
        ok: false,
        score,
        title: 'Время вышло',
        html: ev.problems.length
          ? `<ul style="color:var(--err);font-size:13.5px">${ev.problems.map(p => `<li>${p}</li>`).join('')}</ul>`
          : '',
        lines: [
          ['Выполнено условий', `${ev.okCount} из ${data.conds.length}`],
          [
            'Частичные баллы' + (capped ? ' (не больше половины)' : ''),
            '+' + Math.max(0, score + pen)
          ],
          ['Штрафы', '−' + pen]
        ]
      });
    };

    btn.onclick = () => {
      if (G.paused || !G.active) return;
      const ev = R.evaluate(doll.items(), data.conds);
      if (ev.done) {
        doll.el.classList.add('ok-glow');
        return result(true, G.timer.left);
      }
      G.addPenalty('клиентке не понравилось');
      doll.el.classList.remove('shake');
      void doll.el.offsetWidth;
      doll.el.classList.add('shake');
      reply.className = 'bubble sad';
      reply.innerHTML = `«${UI.pick(DS.TEXT.sad)}»<ul>${ev.problems.map(p => `<li>${p}</li>`).join('')}</ul>`;
      changed = false;
      btn.disabled = true;
      btn.title = 'Измените образ, чтобы показать снова';
    };

    G.startTimer(L.time[r], () => {
      const ev = R.evaluate(doll.items(), data.conds);
      result(ev.done, 0);
    });

    return {
      hint() {
        doll.clear();
        data.solution.forEach(i => doll.wear(i));
      },
      stop() {
        btn.disabled = true;
        ward.locked = true;
        doll.locked = true;
      }
    };
  }
};
