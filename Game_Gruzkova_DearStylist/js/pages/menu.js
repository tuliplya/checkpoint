/* Главное меню: вход по никнейму, главы, правила, демо-режим. */
(function () {
  const UI = DS.UI,
    P = DS.Profile,
    screen = document.getElementById('screen');
  const CHAPTERS = [
    {
      n: 1,
      title: 'Работа стилиста',
      text: 'Читайте письма клиенток и собирайте образ по их пожеланиям.'
    },
    {
      n: 2,
      title: 'Модная память',
      text: 'Запомните эскиз модельера за несколько секунд и повторите его.'
    },
    {
      n: 3,
      title: 'Модный марафон',
      text: 'Ловите нужные вещи с движущегося рейла, пока модель ждёт выхода.'
    }
  ];
  const ROMAN = ['', 'I', 'II', 'III'];

  function render() {
    document.getElementById('topbar').innerHTML = UI.topbar('index');
    P.active() ? renderMenu() : renderLogin();
  }

  function renderLogin() {
    const names = Object.values(P.all()).map(p => p.nick);
    screen.innerHTML = `<div class="login panel">
      <h2>Добро пожаловать в ателье</h2>
      <p style="margin:0">Введите никнейм, чтобы сохранять прогресс и попасть в рейтинг.</p>
      <input type="text" id="nick" maxlength="20" placeholder="Ваш никнейм" autocomplete="off">
      <div class="err" id="err"></div>
      <div class="row"><button class="btn" id="reg">Зарегистрироваться</button><button class="btn primary" id="enter">Войти</button></div>
      ${names.length ? `<div class="known">Уже играли: ${names.map(n => `<button data-n="${UI.esc(n)}">${UI.esc(n)}</button>`).join('')}</div>` : ''}
    </div>`;
    const inp = document.getElementById('nick'),
      err = document.getElementById('err');
    const go = fn => {
      const r = fn(inp.value);
      if (r.error) {
        err.textContent = r.error;
        inp.style.animation = 'shake .3s';
        setTimeout(() => (inp.style.animation = ''), 300);
      } else {
        UI.toast('Здравствуйте, ' + r.profile.nick + '!', 'ok');
        render();
      }
    };
    document.getElementById('enter').onclick = () => go(n => P.login(n));
    document.getElementById('reg').onclick = () => go(n => P.register(n));
    // Enter: войти, если такой игрок есть, иначе зарегистрировать
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') go(n => (P.all()[P.norm(n)] ? P.login(n) : P.register(n)));
    });
    inp.addEventListener('input', () => (err.textContent = ''));
    screen.querySelectorAll('.known button').forEach(
      b =>
        (b.onclick = () => {
          inp.value = b.dataset.n;
          go(n => P.login(n));
        })
    );
    inp.focus();
  }

  function medals(level) {
    const pr = P.getProgress(level),
      best = P.active().best[level];
    // нет незаконченной игры: показываем лучшую попытку (золотые = успешные раунды)
    if (!pr && best)
      return Array.from(
        { length: 5 },
        (_, i) => `<span class="medal${i < best.successes ? ' ok' : ' fail'}"></span>`
      ).join('');
    let html = '';
    for (let i = 0; i < 5; i++) {
      const r = pr && pr.results[i];
      html += `<span class="medal${r ? (r.ok ? ' ok' : ' fail') : pr && i === pr.results.length ? ' cur' : ''}"></span>`;
    }
    return html;
  }

  function renderMenu() {
    const pr = P.active(),
      t = P.totals(pr);
    screen.innerHTML = `<div class="greet"><div><h2>Здравствуйте, ${UI.esc(pr.nick)}!</h2>
        <div class="total">Всего баллов: <b>${t.score}</b> · пройдено глав: <b>${t.passed}</b> из 3</div></div>
        <button class="btn small" id="logout">Сменить игрока</button></div>
      <div class="chapters">${CHAPTERS.map(c => {
        const open = P.isUnlocked(c.n),
          b = pr.best[c.n],
          prog = P.getProgress(c.n);
        return `<article class="chapter panel${open ? '' : ' locked'}">
          ${open ? '' : `<svg class="lock" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`}
          ${b && b.passed ? '<span class="passed">Пройдено</span>' : ''}
          <div class="num">Глава ${ROMAN[c.n]}</div><h3>${c.title}</h3><p>${c.text}</p>
          <div class="medals">${medals(c.n)}</div>
          <div class="best">${b ? `Лучший результат: <b>${b.score}</b> (успешно ${b.successes} из 5)` : open ? 'Ещё не сыграно' : `Откроется после главы ${ROMAN[c.n - 1]}`}</div>
          <a class="btn${open ? ' primary' : ''}" href="game.html?level=${c.n}">${prog ? `Продолжить (раунд ${prog.results.length + 1})` : b ? 'Сыграть снова' : 'Играть'}</a>
        </article>`;
      }).join('')}</div>
      <div class="menu-actions">
        <a class="btn" href="atelier.html">Мастерская</a>
        <a class="btn" href="rating.html">Рейтинг</a>
        <button class="btn" id="rules">Правила</button>
        <button class="btn" id="demo">Демо для преподавателя</button>
      </div>`;
    document.getElementById('logout').onclick = () => {
      P.logout();
      render();
    };
    document.getElementById('rules').onclick = showRules;
    document.getElementById('demo').onclick = showDemo;
  }

  function showRules() {
    UI.modal(
      `<h2>Правила игры</h2><ul class="rules-list">${DS.TEXT.rules.map(r => `<li>${r}</li>`).join('')}</ul>`
    );
  }

  function showDemo() {
    UI.modal(
      `<h2>Демо-режим</h2><p>Все главы открыты сразу, результаты не сохраняются и не попадают в рейтинг.
      В игре появится кнопка «Подсказка», которая показывает правильный образ.</p>
      <div class="demo-levels">${[1, 2, 3].map(n => `<a class="btn primary" href="game.html?level=${n}&demo=1">Глава ${ROMAN[n]}</a>`).join('')}</div>`,
      [{ text: 'Закрыть', value: false }]
    );
  }

  render();
})();
