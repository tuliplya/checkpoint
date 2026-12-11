/* Профили игроков, прогресс и лучшие результаты. */
window.DS = window.DS || {};
DS.Profile = {
  norm: nick => nick.trim().toLowerCase(),
  all() {
    return DS.Store.get('profiles', {});
  },
  saveAll(p) {
    return DS.Store.set('profiles', p);
  },
  active() {
    const k = DS.Store.get('active', null);
    const p = this.all();
    return k && p[k] ? p[k] : null;
  },
  validate(nick) {
    nick = nick.trim();
    if (nick.length < 1) return 'Введите никнейм';
    if (nick.length > 20) return 'Никнейм не длиннее 20 символов';
    return '';
  },
  register(nick) {
    const err = this.validate(nick);
    if (err) return { error: err };
    const p = this.all(),
      k = this.norm(nick);
    if (p[k]) return { error: 'Такой никнейм уже есть. Нажмите «Войти» или выберите другой.' };
    p[k] = { nick: nick.trim(), created: Date.now(), best: {}, custom: [] };
    if (!this.saveAll(p)) return { error: 'Не хватает места в браузере' };
    DS.Store.set('active', k);
    return { profile: p[k] };
  },
  login(nick) {
    const err = this.validate(nick);
    if (err) return { error: err };
    const p = this.all(),
      k = this.norm(nick);
    if (!p[k]) return { error: 'Такого игрока нет. Нажмите «Зарегистрироваться».' };
    DS.Store.set('active', k);
    return { profile: p[k] };
  },
  logout() {
    DS.Store.remove('active');
  },
  update(fn) {
    const k = DS.Store.get('active', null),
      p = this.all();
    if (!k || !p[k]) return false;
    fn(p[k]);
    return this.saveAll(p);
  },
  isUnlocked(level) {
    if (level === 1) return true;
    const a = this.active();
    return !!(a && a.best[level - 1] && a.best[level - 1].passed);
  },
  // Лучшая попытка: пройденная важнее непройденной, затем больше баллов
  saveLevelResult(level, res) {
    let improved = false;
    const saved = this.update(pr => {
      const old = pr.best[level];
      if (
        !old ||
        (res.passed && !old.passed) ||
        (res.passed === old.passed && res.score > old.score)
      ) {
        pr.best[level] = {
          score: res.score,
          successes: res.successes,
          passed: res.passed,
          date: Date.now()
        };
        improved = true;
      }
    });
    if (!saved && DS.UI) DS.UI.toast('Не удалось сохранить результат в браузере', 'err', 3000);
    return improved;
  },
  resetResults() {
    this.update(pr => {
      pr.best = {};
    });
    const pg = DS.Store.get('progress', {});
    delete pg[DS.Store.get('active')];
    DS.Store.set('progress', pg);
  },
  // Незаконченный уровень: номер раунда и результаты сыгранных раундов
  getProgress(level) {
    const pg = DS.Store.get('progress', {});
    const m = pg[DS.Store.get('active')] || {};
    return m[level] || null;
  },
  setProgress(level, data) {
    const pg = DS.Store.get('progress', {}),
      k = DS.Store.get('active');
    pg[k] = pg[k] || {};
    if (data) pg[k][level] = data;
    else delete pg[k][level];
    DS.Store.set('progress', pg);
  },
  totals(pr) {
    let score = 0,
      passed = 0,
      succ = 0,
      date = 0;
    for (const l of [1, 2, 3]) {
      const b = pr.best[l];
      if (!b) continue;
      score += b.score;
      succ += b.successes;
      if (b.passed) passed++;
      date = Math.max(date, b.date);
    }
    return { score, passed, succ, date };
  },
  ranking() {
    const p = this.all();
    return Object.entries(p)
      .map(([k, pr]) => ({ key: k, nick: pr.nick, best: pr.best, ...this.totals(pr) }))
      .filter(r => r.score > 0 || Object.keys(r.best).length)
      .sort(
        (a, b) => b.score - a.score || b.passed - a.passed || b.succ - a.succ || a.date - b.date
      );
  }
};
