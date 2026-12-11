/* Генератор заданий. Каждый раз задание новое, но всегда решаемое:
   условия берутся из случайного «правильного» образа, а потом перебором проверяется,
   сколько решений есть среди вещей раунда. */
window.DS = window.DS || {};
DS.Gen = {
  // Параметры раундов по ТЗ: время, число вещей, число условий, скорость и т.д.
  LEVELS: {
    1: { time: [60, 55, 50, 45, 40], items: [8, 10, 12, 14, 16], conds: [1, 1, 2, 2, 3] },
    2: {
      memo: [10, 8, 6, 5, 4],
      time: [45, 40, 35, 30, 25],
      items: [6, 8, 10, 12, 16],
      size: [[1, 2], [2], [2], [3], [3]]
    },
    3: {
      time: [45, 40, 35, 30, 25],
      items: [8, 10, 12, 14, 16],
      conds: [1, 1, 2, 2, 3],
      speed: [60, 80, 100, 120, 140]
    }
  },
  byCat(pool) {
    const m = { top: [], bottom: [], dress: [], outerwear: [] };
    pool.forEach(i => m[i.cat].push(i));
    return m;
  },

  // Все образы из набора вещей: верх+низ или платье, с верхней одеждой или без, сезон общий
  outfits(pool) {
    const m = this.byCat(pool),
      bases = [],
      res = [];
    m.top.forEach(t => m.bottom.forEach(b => bases.push([t, b])));
    m.dress.forEach(d => bases.push([d]));
    bases.forEach(b => {
      if (DS.Rules.seasonOk(b)) {
        res.push(b);
        m.outerwear.forEach(o => {
          const x = b.concat(o);
          if (DS.Rules.seasonOk(x)) res.push(x);
        });
      }
    });
    return res;
  },
  solutions(pool, conds) {
    return this.outfits(pool).filter(o => DS.Rules.evaluate(o, conds).done);
  },

  // Возможные условия, которые выполняет образ target
  candidates(target, pool) {
    const R = DS.Rules,
      c = [],
      cats = target.map(i => i.cat),
      colors = target.map(i => i.color);
    R.commonSeasons(target).forEach(v => c.push({ type: 'season', value: v, w: 3 }));
    R.commonStyles(target).forEach(v => c.push({ type: 'style', value: v, w: 4 }));
    [...new Set(colors)].forEach(v => c.push({ type: 'hasColor', value: v, w: 2 }));
    [...new Set(pool.map(i => i.color))]
      .filter(v => !colors.includes(v))
      .forEach(v => c.push({ type: 'noColor', value: v, w: 0.4 }));
    if (cats.includes('outerwear')) c.push({ type: 'needCat', value: 'outerwear', w: 2 });
    else c.push({ type: 'noCat', value: 'outerwear', w: 1 });
    if (cats.includes('dress')) c.push({ type: 'needCat', value: 'dress', w: 1.5 });
    else c.push({ type: 'noCat', value: 'dress', w: 1 });
    target.forEach(i => {
      if (DS.TEXT.groups[i.group]) c.push({ type: 'group', value: i.group, w: 1.5 });
    });
    return c;
  },
  // Случайный выбор n условий разных типов с учётом весов
  pickConds(cands, n) {
    const res = [],
      used = new Set();
    let list = cands.slice();
    while (res.length < n && list.length) {
      const sum = list.reduce((s, x) => s + x.w, 0);
      let r = Math.random() * sum,
        k = 0;
      while (r > list[k].w && k < list.length - 1) {
        r -= list[k].w;
        k++;
      }
      const pick = list[k];
      res.push({ type: pick.type, value: pick.value });
      used.add(pick.type);
      list = list.filter(
        x =>
          !used.has(x.type) &&
          !(x.type.endsWith('Cat') && used.has(x.type === 'needCat' ? 'noCat' : 'needCat'))
      );
    }
    return res;
  },

  // Уровни 1 и 3: условия + набор вещей, где решений не меньше minSol
  condRound(level, r, minSol, pool = DS.CATALOG) {
    const L = this.LEVELS[level],
      n = L.conds[r],
      N = L.items[r],
      all = this.outfits(pool);
    for (let attempt = 0; attempt < 300; attempt++) {
      let target = DS.UI.pick(all);
      if (target.length > 2 && Math.random() < 0.5) continue; // верхняя одежда примерно в трети заданий
      const conds = this.pickConds(this.candidates(target, pool), n);
      const sols = all.filter(o => DS.Rules.evaluate(o, conds).done);
      if (sols.length < minSol || sols.length > 140) continue; // слишком «узкие» и слишком «широкие» задания не берём
      const chosen = new Map(target.map(i => [i.id, i]));
      if (minSol > 1) {
        const other = DS.UI.shuffle(sols).find(o => o.some(i => !chosen.has(i.id)));
        if (!other) continue;
        other.forEach(i => chosen.set(i.id, i));
      }
      if (chosen.size > N) continue;
      // Добор: вещи, нарушающие условия, и случайные вещи, чтобы было из чего выбирать
      const rest = DS.UI.shuffle(pool.filter(i => !chosen.has(i.id)));
      const bad = rest.filter(i => DS.Rules.violation(i, conds));
      for (const i of bad.slice(0, Math.ceil((N - chosen.size) / 2))) chosen.set(i.id, i);
      for (const i of rest) {
        if (chosen.size >= N) break;
        chosen.set(i.id, i);
      }
      const items = DS.UI.shuffle([...chosen.values()]);
      const roundSols = this.solutions(items, conds);
      if (roundSols.length < minSol) continue;
      return {
        conds,
        items,
        solution: target,
        solutions: roundSols,
        dollId: DS.UI.pick(DS.DOLLS).id
      };
    }
    // запасной вариант (на практике не встречается): одно условие на сезон
    const t = DS.UI.pick(all);
    const conds = [{ type: 'season', value: DS.Rules.commonSeasons(t)[0] }];
    return {
      conds,
      items: DS.UI.shuffle(pool).slice(0, N),
      solution: t,
      solutions: [t],
      dollId: DS.DOLLS[0].id
    };
  },

  // Уровень 2: эскиз из 1–3 вещей и гардероб с похожими вещами
  sketchRound(r, pool = DS.CATALOG) {
    const L = this.LEVELS[2],
      size = DS.UI.pick(L.size[r]),
      N = L.items[r],
      all = this.outfits(pool);
    const fits = all.filter(o => o.length === size);
    const sketch = DS.UI.pick(fits);
    const ids = new Set(sketch.map(i => i.id));
    // сначала вещи тех же категорий (чтобы было из чего путать), потом любые
    const cats = new Set(
      sketch
        .map(i => i.cat)
        .concat(sketch.some(i => i.cat === 'dress') ? ['top', 'bottom'] : ['dress'])
    );
    const same = DS.UI.shuffle(pool.filter(i => !ids.has(i.id) && cats.has(i.cat)));
    const other = DS.UI.shuffle(pool.filter(i => !ids.has(i.id) && !cats.has(i.cat)));
    const items = sketch.concat(same, other).slice(0, N);
    return { sketch, items: DS.UI.shuffle(items), dollId: DS.UI.pick(DS.DOLLS).id };
  },

  // Письмо клиентки для уровня 1
  letter(conds, dollId) {
    const T = DS.TEXT,
      U = DS.UI,
      doll = DS.DOLLS.find(d => d.id === dollId);
    const st = conds.find(c => c.type === 'style'),
      se = conds.find(c => c.type === 'season');
    const sit = U.pick(T.situations[st ? st.value : se ? se.value : 'none']);
    const lines = conds.map(c =>
      typeof T.letter[c.type] === 'function' ? T.letter[c.type](c.value) : T.letter[c.type][c.value]
    );
    return {
      greeting: U.pick(T.greetings),
      body: [sit].concat(lines).join(' '),
      closing: U.pick(T.closings),
      name: doll.name
    };
  }
};
