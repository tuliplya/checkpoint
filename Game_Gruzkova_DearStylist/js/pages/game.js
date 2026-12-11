/* Игровая страница: раунды, таймер, баллы, пауза, справка, сохранение прогресса.
   Сама механика каждого уровня — в js/levels/levelN.js. */
(function () {
  const UI = DS.UI,
    P = DS.Profile,
    $ = id => document.getElementById(id);
  const q = new URLSearchParams(location.search);
  const level = Math.min(3, Math.max(1, parseInt(q.get('level'), 10) || 1));
  const demo = q.get('demo') === '1';
  const ROMAN = ['', 'I', 'II', 'III'],
    ROUNDS = 5;

  // Без профиля и на закрытую главу попасть нельзя (кроме демо-режима)
  if (!demo && !P.active()) {
    location.href = 'index.html';
    return;
  }
  if (!demo && !P.isUnlocked(level)) {
    location.href = 'index.html';
    return;
  }

  document.body.classList.add('lv' + level);
  $('btnMenu').innerHTML = DS.ICONS.home;
  $('btnHelp').innerHTML = DS.ICONS.help;
  $('btnPause').innerHTML = DS.ICONS.pause;
  if (demo) {
    $('demoBadge').classList.remove('hidden');
    $('btnHint').classList.remove('hidden');
  }

  const G = (DS.Game = {
    level,
    demo,
    round: 0,
    results: [],
    left: $('left'),
    center: $('center'),
    right: $('right'),
    bottom: $('bottom'),
    timer: null,
    paused: false,
    active: false,
    penalty: 0,
    mod: null,

    total() {
      return this.results.reduce((s, r) => s + r.score, 0);
    },
    hud() {
      $('title').innerHTML =
        `Глава ${ROMAN[level]}<small>Раунд ${Math.min(this.round + 1, ROUNDS)} из ${ROUNDS}</small>`;
      $('medals').innerHTML = Array.from({ length: ROUNDS }, (_, i) => {
        const r = this.results[i];
        return `<span class="medal${r ? (r.ok ? ' ok' : ' fail') : i === this.round ? ' cur' : ''}" title="Раунд ${i + 1}"></span>`;
      }).join('');
      $('score').innerHTML =
        this.total() + (this.penalty ? `<span class="pen">−${this.penalty}</span>` : '');
    },
    // Таймер. memo = отсчёт запоминания (уровень 2): краснеет на последних 2 секундах
    startTimer(sec, onEnd, memo = false) {
      if (this.timer) this.timer.stop();
      const box = $('timer');
      box.classList.toggle('memo', memo);
      this.timer = new DS.Timer(
        sec,
        (left, total) => {
          $('timerFill').style.width = (left / total) * 100 + '%';
          $('timerNum').textContent = Math.ceil(left);
          box.classList.toggle('low', left <= (memo ? 2 : 10));
        },
        onEnd
      );
      this.timer.start();
    },
    addPenalty(reason) {
      this.penalty += DS.Score.PENALTY;
      this.hud();
      UI.toast(`−${DS.Score.PENALTY} баллов: ${reason}`, 'err', 2200);
    },
    clearField() {
      this.left.innerHTML = '';
      this.center.innerHTML = '';
      this.right.innerHTML = '';
      this.bottom.innerHTML = '';
      this.bottom.classList.add('hidden');
      this.right.classList.remove('hidden');
    },

    startRound() {
      this.penalty = 0;
      this.active = true;
      this.paused = false;
      if (this.mod && this.mod.destroy) this.mod.destroy();
      this.clearField();
      this.hud();
      this.mod = DS.Levels[level].start(this, this.round);
    },
    // Конец раунда: res = { ok, score, title, lines: [[текст, баллы]], html, node }
    async finishRound(res) {
      if (!this.active) return;
      this.active = false;
      if (this.timer) this.timer.stop();
      if (this.mod && this.mod.stop) this.mod.stop();
      this.results.push({ ok: res.ok, score: res.score });
      this.penalty = 0;
      if (!demo) {
        P.setProgress(level, { results: this.results });
        // 3 успешных раунда: глава засчитана сразу, следующая открывается, даже если выйти в меню до конца
        const succ = this.results.filter(r => r.ok).length;
        if (succ === 3) {
          P.saveLevelResult(level, { score: this.total(), successes: succ, passed: true });
          if (level < 3)
            setTimeout(() => UI.toast(`Глава ${ROMAN[level + 1]} открыта!`, 'ok', 2600), 400);
        }
      }
      this.hud();
      if (res.ok) confetti();
      const last = this.results.length >= ROUNDS;
      const reply = UI.pick(res.ok ? DS.TEXT.happy : DS.TEXT.sad);
      const p = UI.modal(
        `<div class="result-head"><h2>${res.title}</h2><div class="big">+${res.score}</div></div>
        <div class="bubble ${res.ok ? 'happy' : 'sad'}">«${reply}»</div>${res.html || ''}
        <ul class="result-lines">${(res.lines || []).map(l => `<li><span>${l[0]}</span><b>${l[1]}</b></li>`).join('')}</ul>`,
        [{ text: last ? 'Итоги главы' : 'Следующий раунд', primary: true, value: true }]
      );
      if (res.node) document.querySelector('.modal-back:last-child .result-lines').before(res.node);
      await p;
      if (last) return this.finishLevel();
      this.round++;
      this.startRound();
    },
    async finishLevel() {
      const succ = this.results.filter(r => r.ok).length,
        score = this.total(),
        passed = succ >= 3;
      let improved = false;
      if (!demo) {
        improved = P.saveLevelResult(level, { score, successes: succ, passed });
        P.setProgress(level, null);
      }
      if (passed) confetti(60);
      const btns = [
        { text: 'В меню', value: 'menu' },
        { text: 'Сыграть ещё раз', value: 'again' }
      ];
      if (passed && level < 3)
        btns.push({ text: `Глава ${ROMAN[level + 1]}`, primary: true, value: 'next' });
      const v = await UI.modal(
        `<div class="result-head"><h2>${passed ? 'Глава пройдена!' : 'Глава не пройдена'}</h2>
        <div class="big">${score}</div><p>Успешных раундов: <b>${succ}</b> из ${ROUNDS}. ${passed ? (level < 3 ? `Открыта глава ${ROMAN[level + 1]}.` : 'Вы прошли всю игру!') : 'Нужно хотя бы 3 успешных раунда.'}</p>
        ${demo ? '<p class="season-warn" style="font-size:14px">Это демо-режим для преподавателя: результат не сохраняется, и в обычной игре следующая глава не откроется. Чтобы открыть её, пройдите главу из карточки в меню.</p>' : improved ? '<p>Это ваш новый лучший результат!</p>' : ''}</div>`,
        btns
      );
      if (v === 'menu') location.href = 'index.html';
      else if (v === 'next') location.href = `game.html?level=${level + 1}${demo ? '&demo=1' : ''}`;
      else {
        this.round = 0;
        this.results = [];
        this.startRound();
      }
    },

    pause(show = true) {
      if (!this.active || this.paused) return false;
      this.paused = true;
      if (this.timer) this.timer.pause();
      if (show) {
        const c = UI.el(
          'div',
          'pause-cover',
          `<div class="panel" style="text-align:center"><h2>Пауза</h2><p>Поле скрыто, время остановлено.</p></div>`
        );
        const b = UI.el('button', 'btn primary', 'Продолжить');
        b.onclick = () => this.resume();
        c.firstChild.appendChild(b);
        c.id = 'pauseCover';
        document.body.appendChild(c);
        b.focus();
      }
      $('btnPause').innerHTML = DS.ICONS.play;
      return true;
    },
    resume() {
      if (!this.paused) return;
      const c = $('pauseCover');
      if (c) c.remove();
      this.paused = false;
      if (this.timer) this.timer.resume();
      $('btnPause').innerHTML = DS.ICONS.pause;
    },
    async help() {
      const wasPaused = this.paused,
        did = this.pause(false),
        I = DS.TEXT.intros[level];
      await UI.modal(
        `<h2>Справка</h2><h3>${I.title}</h3><ul class="intro-controls">${I.controls.map(c => `<li>${c}</li>`).join('')}</ul>
        <h3>Общие правила</h3><ul class="intro-controls">${DS.TEXT.rules
          .slice(1, 7)
          .map(r => `<li>${r}</li>`)
          .join('')}</ul>
        <p class="keys"><kbd>Esc</kbd> пауза · <kbd>F1</kbd> справка</p>`,
        [{ text: 'Вернуться к игре', primary: true, value: 1 }]
      );
      if (did && !wasPaused) this.resume();
    }
  });

  function confetti(n = 30) {
    const colors = ['#B5677D', '#C9A66B', '#F3D3DC', '#9CCFEA', '#F5D76E'];
    for (let i = 0; i < n; i++) {
      const c = UI.el('div', 'confetti');
      c.style.left = Math.random() * 100 + 'vw';
      c.style.background = UI.pick(colors);
      c.style.animationDuration = 1.6 + Math.random() * 1.6 + 's';
      c.style.animationDelay = Math.random() * 0.4 + 's';
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 4000);
    }
  }

  // Кнопки панели и клавиши
  $('btnPause').onclick = () => (G.paused ? G.resume() : G.pause());
  $('btnHelp').onclick = () => G.help();
  $('btnHint').onclick = () => G.active && G.mod && G.mod.hint && G.mod.hint();
  $('btnMenu').onclick = async () => {
    if (!G.active) {
      location.href = 'index.html';
      return;
    }
    const did = G.pause(false);
    const ok = await UI.confirm(
      `Выйти в меню? Текущий раунд не засчитается${demo ? '' : ', а сыгранные раунды сохранятся'}.`,
      'Выйти',
      'Остаться'
    );
    if (ok) location.href = 'index.html';
    else if (did) G.resume();
  };
  document.addEventListener('keydown', e => {
    if (document.querySelector('.modal-back')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      G.paused ? G.resume() : G.pause();
    }
    if (e.key === 'F1') {
      e.preventDefault();
      G.help();
    }
  });

  // Вступление к главе и продолжение сохранённой игры
  (async function intro() {
    G.hud();
    const I = DS.TEXT.intros[level],
      saved = !demo && P.getProgress(level);
    const btns =
      saved && saved.results.length < ROUNDS
        ? [
            { text: 'Начать заново', value: 'new' },
            {
              text: `Продолжить с раунда ${saved.results.length + 1}`,
              primary: true,
              value: 'cont'
            }
          ]
        : [{ text: 'Начать', primary: true, value: 'new' }];
    const v = await UI.modal(
      `<h2>${I.title}</h2><p>${I.story}</p><h3>Управление</h3><ul class="intro-controls">${I.controls.map(c => `<li>${c}</li>`).join('')}</ul>
      ${demo ? '<p><i>Демо-режим: результаты не сохраняются, есть кнопка «Подсказка».</i></p>' : ''}`,
      btns
    );
    if (v === 'cont') {
      G.results = saved.results;
      G.round = saved.results.length;
    } else if (!demo) P.setProgress(level, null);
    G.startRound();
  })();
})();
