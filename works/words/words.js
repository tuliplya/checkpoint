(function () {
  'use strict';

  var input    = document.getElementById('input');
  var parseBtn = document.getElementById('parseBtn');
  var clearBtn = document.getElementById('clearBtn');
  var block3   = document.getElementById('block3');
  var field    = document.getElementById('block2');
  var output   = document.getElementById('output');

  var baseColor = 'hsl(' + Math.floor(Math.random() * 360) + ', 35%, 72%)';

  function randomColor() {
    return 'hsl(' + Math.floor(Math.random() * 360) + ', 70%, 62%)';
  }

  var dict = {};
  var items = {};

  function parseString(str) {
    var tokens = str.split(/\s*[-–—]\s*/)
      .map(function (t) { return t.trim(); })
      .filter(function (t) { return t !== ''; });

    var lower = [], upper = [], nums = [];

    tokens.forEach(function (t) {
      if (/^\d+([.,]\d+)?$/.test(t)) {
        nums.push(t);
      } else {
        var c = t.charAt(0);
        if (c !== c.toLowerCase() && c === c.toUpperCase()) {
          upper.push(t);
        } else {
          lower.push(t);
        }
      }
    });

    var byAlphabet = function (x, y) { return x.localeCompare(y, 'ru'); };
    lower.sort(byAlphabet);
    upper.sort(byAlphabet);
    nums.sort(function (x, y) {
      return parseFloat(x.replace(',', '.')) - parseFloat(y.replace(',', '.'));
    });

    var result = {};
    lower.forEach(function (w, i) { result['a' + (i + 1)] = w; });
    upper.forEach(function (w, i) { result['b' + (i + 1)] = w; });
    nums.forEach(function (w, i)  { result['n' + (i + 1)] = w; });
    return result;
  }

  function renderPool() {
    Object.keys(items)
      .map(function (k) { return items[k]; })
      .filter(function (it) { return !it.inField && !it.el.classList.contains('dragging'); })
      .sort(function (a, b) { return a.index - b.index; })
      .forEach(function (it) { block3.appendChild(it.el); });
  }

  function createItem(key, text, index) {
    var el = document.createElement('div');
    el.className = 'item';
    el.textContent = key + ' ' + text;
    el.style.background = baseColor;
    var it = { key: key, text: text, index: index, el: el, inField: false, color: baseColor };
    items[key] = it;
    attachDrag(it);
    return it;
  }

  function rem(px) {
    return (px / parseFloat(getComputedStyle(document.documentElement).fontSize)) + 'rem';
  }

  function inside(rect, x, y) {
    return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
  }

  function placeInField(it, left, top) {
    var maxL = field.clientWidth  - it.el.offsetWidth;
    var maxT = field.clientHeight - it.el.offsetHeight;
    it.el.style.left = rem(Math.max(0, Math.min(left, maxL)));
    it.el.style.top  = rem(Math.max(0, Math.min(top,  maxT)));
  }

  function attachDrag(it) {
    var el = it.el;

    el.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      e.preventDefault();

      var rect = el.getBoundingClientRect();
      var offX = e.clientX - rect.left;
      var offY = e.clientY - rect.top;
      var startX = e.clientX, startY = e.clientY;
      var threshold = parseFloat(getComputedStyle(document.documentElement).fontSize) * 0.3;
      var dragging = false;
      var prev = { left: el.style.left, top: el.style.top };

      function onMove(ev) {
        if (!dragging) {
          if (Math.abs(ev.clientX - startX) < threshold &&
              Math.abs(ev.clientY - startY) < threshold) return;
          dragging = true;
          el.style.width  = rem(rect.width);
          el.style.height = rem(rect.height);
          el.classList.add('dragging');
        }
        el.style.left = rem(ev.clientX - offX);
        el.style.top  = rem(ev.clientY - offY);
      }

      function onUp(ev) {
        document.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerup', onUp);
        document.removeEventListener('pointercancel', onUp);

        if (!dragging) {
          if (it.inField) addWord(it);
          return;
        }

        el.classList.remove('dragging');
        el.style.width = '';
        el.style.height = '';

        var fRect = field.getBoundingClientRect();
        var pRect = block3.getBoundingClientRect();

        if (inside(fRect, ev.clientX, ev.clientY)) {
          if (!it.inField) {
            it.inField = true;
            it.color = randomColor();
            el.style.background = it.color;
          }
          el.classList.add('in-field');
          field.appendChild(el);
          placeInField(it,
            ev.clientX - offX - fRect.left - field.clientLeft,
            ev.clientY - offY - fRect.top  - field.clientTop);
        } else if (it.inField && inside(pRect, ev.clientX, ev.clientY)) {
          it.inField = false;
          it.color = baseColor;
          el.classList.remove('in-field');
          el.style.left = '';
          el.style.top = '';
          el.style.background = baseColor;
          renderPool();
        } else if (it.inField) {
          el.style.left = prev.left;
          el.style.top  = prev.top;
        } else {
          el.style.left = '';
          el.style.top = '';
          renderPool();
        }
      }

      document.addEventListener('pointermove', onMove);
      document.addEventListener('pointerup', onUp);
      document.addEventListener('pointercancel', onUp);
    });
  }

  function addWord(it) {
    var span = document.createElement('span');
    span.textContent = it.text;
    span.style.color = it.color;
    output.appendChild(span);
  }

  function clearAll() {
    block3.innerHTML = '';
    field.innerHTML = '';
    output.innerHTML = '';
    items = {};
    dict = {};
  }

  function parse() {
    clearAll();
    dict = parseString(input.value);
    Object.keys(dict).forEach(function (key, i) {
      createItem(key, dict[key], i);
    });
    renderPool();
  }

  parseBtn.addEventListener('click', parse);
  clearBtn.addEventListener('click', function () {
    clearAll();
    input.value = '';
  });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') parse();
  });
})();
