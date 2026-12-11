/* Таблица рейтинга: строится заново из профилей в localStorage. */
(function () {
  const UI = DS.UI,
    P = DS.Profile;
  document.getElementById('topbar').innerHTML = UI.topbar('rating');
  const me = DS.Store.get('active', null);
  const resetBtn = document.getElementById('reset');
  if (!me) resetBtn.classList.add('hidden');

  function render() {
    const rows = P.ranking(),
      box = document.getElementById('table');
    if (!rows.length) {
      box.innerHTML =
        '<div class="empty">Пока никто не сыграл. Станьте первым стилистом в рейтинге!</div>';
      return;
    }
    const lv = (r, n) => (r.best[n] ? r.best[n].score + (r.best[n].passed ? ' ✓' : '') : '—');
    box.innerHTML = `<table class="rating"><thead><tr><th>Место</th><th>Игрок</th>
      <th class="r opt">Глава I</th><th class="r opt">Глава II</th><th class="r opt">Глава III</th><th class="r">Глав</th><th class="r">Баллы</th></tr></thead><tbody>
      ${rows
        .map(
          (r, i) => `<tr class="${r.key === me ? 'me' : ''}" style="animation-delay:${i * 0.05}s">
        <td class="n">${i < 3 ? `<span class="place p${i + 1}">${i + 1}</span>` : i + 1}</td><td>${UI.esc(r.nick)}</td>
        <td class="r opt">${lv(r, 1)}</td><td class="r opt">${lv(r, 2)}</td><td class="r opt">${lv(r, 3)}</td>
        <td class="r">${r.passed}</td><td class="r"><b>${r.score}</b></td></tr>`
        )
        .join('')}
      </tbody></table>`;
  }

  resetBtn.onclick = async () => {
    if (
      await UI.confirm(
        'Удалить все ваши результаты? Главы снова закроются, это нельзя отменить.',
        'Удалить'
      )
    ) {
      P.resetResults();
      UI.toast('Результаты сброшены', 'warn');
      render();
    }
  };
  render();
})();
