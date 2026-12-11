/* Проверка образа: полнота, общий сезон, условия клиентки. */
window.DS = window.DS || {};
DS.Rules = {
  // Полный образ: верх + низ или платье (верхняя одежда по желанию)
  complete: items =>
    items.some(i => i.cat === 'dress') ||
    (items.some(i => i.cat === 'top') && items.some(i => i.cat === 'bottom')),
  inter(lists) {
    return lists.length ? lists.reduce((a, b) => a.filter(x => b.includes(x))) : [];
  },
  commonSeasons(items) {
    return this.inter(items.map(i => i.seasons));
  },
  commonStyles(items) {
    return this.inter(items.map(i => i.styles));
  },
  seasonOk(items) {
    return items.length > 0 && this.commonSeasons(items).length > 0;
  },

  check(items, c) {
    switch (c.type) {
      case 'season':
        return items.length > 0 && items.every(i => i.seasons.includes(c.value));
      case 'style':
        return items.length > 0 && items.every(i => i.styles.includes(c.value));
      case 'hasColor':
        return items.some(i => i.color === c.value);
      case 'noColor':
        return !items.some(i => i.color === c.value);
      case 'needCat':
        return items.some(i => i.cat === c.value);
      case 'noCat':
        return !items.some(i => i.cat === c.value);
      case 'group':
        return items.some(i => i.group === c.value);
    }
    return false;
  },
  // Полная проверка: что выполнено и что нет (для ответа клиентки и для частичных баллов)
  evaluate(items, conds) {
    const results = conds.map(c => ({ cond: c, ok: this.check(items, c) }));
    const complete = this.complete(items),
      seasonOk = this.seasonOk(items);
    const okCount = results.filter(r => r.ok).length;
    const problems = [];
    if (!complete) problems.push('Образ не полный: нужен верх и низ или платье');
    if (items.length && !seasonOk)
      problems.push('Вещи из разных сезонов: летнее и зимнее вместе не носят');
    results
      .filter(r => !r.ok)
      .forEach(r => problems.push('Не выполнено: ' + this.text(r.cond).toLowerCase()));
    return {
      results,
      complete,
      seasonOk,
      okCount,
      done: complete && seasonOk && okCount === conds.length,
      problems
    };
  },
  // Явное нарушение одной вещью (для уровня 3, где пойманная вещь сразу надевается)
  violation(item, conds) {
    return (
      conds.find(
        c =>
          (c.type === 'noColor' && item.color === c.value) ||
          (c.type === 'noCat' && item.cat === c.value) ||
          (c.type === 'season' && !item.seasons.includes(c.value)) ||
          (c.type === 'style' && !item.styles.includes(c.value))
      ) || null
    );
  },
  text: c => DS.TEXT.short[c.type](c.value)
};

/* Баллы: 100 / 150 / 200 за успешный раунд + 1 за каждую оставшуюся секунду − штрафы. */
DS.Score = {
  BASE: { 1: 100, 2: 150, 3: 200 },
  PENALTY: 10,
  success(level, secondsLeft, penalty) {
    return Math.max(0, this.BASE[level] + Math.ceil(secondsLeft) - penalty);
  },
  // Время вышло: часть базовых баллов за выполненное; если образ неполный или вещи из разных сезонов, не больше половины
  partial(level, fraction, capped, penalty) {
    const f = capped ? Math.min(fraction, 0.5) : fraction;
    return Math.max(0, Math.round(this.BASE[level] * f) - penalty);
  }
};
