/* Renders the feature text from features.js. Content is set with
   textContent only. */
(function () {
  'use strict';
  var data = window.NETLENS || { groups: [], features: [] };
  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    for (var k in attrs || {}) {
      if (k === 'text') el.textContent = attrs[k];
      else el.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) el.appendChild(c); });
    return el;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  document.querySelectorAll('[data-count]').forEach(function (el) {
    el.textContent = String(data.features.length);
  });

  // Situations on the front page, grouped.
  var host = document.getElementById('situations');
  if (host) {
    var n = 0;
    data.groups.forEach(function (g) {
      var items = data.features.filter(function (f) { return f.group === g.id && f.situation; });
      if (!items.length) return;
      var group = h('section', { class: 'group', 'aria-labelledby': 'g-' + g.id }, [
        h('header', { class: 'group-head' }, [
          h('h3', { id: 'g-' + g.id, text: g.title }),
          h('p', { text: g.lede })
        ])
      ]);
      items.forEach(function (f) {
        n += 1;
        var text = h('div', { class: 'sit-text' }, [
          h('p', { class: 'sit-index mono', text: pad(n) + '  ' + f.title }),
          h('dl', { class: 'sit' }, [
            h('dt', { text: 'Situation' }), h('dd', { class: 'sit-problem', text: f.situation }),
            h('dt', { text: 'In netlens' }), h('dd', { text: f.action }),
            h('dt', { text: 'You see' }), h('dd', { text: f.result })
          ])
        ]);
        var fig = null;
        if (f.shot) {
          fig = h('figure', { class: 'sit-shot' }, [
            h('img', { src: f.shot.src, width: f.shot.w, height: f.shot.h, alt: f.shot.alt, loading: 'lazy', decoding: 'async' })
          ]);
        }
        group.appendChild(h('article', { class: 'situation', id: f.id }, [text, fig]));
      });
      host.appendChild(group);
    });
  }

  // The complete list.
  var all = document.getElementById('all');
  if (all) {
    data.groups.forEach(function (g) {
      var items = data.features.filter(function (f) { return f.group === g.id; });
      if (!items.length) return;
      var rows = items.map(function (f) {
        return h('tr', { id: f.id }, [
          h('th', { scope: 'row', text: f.title }),
          h('td', { text: f.summary })
        ]);
      });
      all.appendChild(h('section', { class: 'list-group', 'aria-labelledby': 'l-' + g.id }, [
        h('h2', { id: 'l-' + g.id, text: g.title }),
        h('table', { class: 'feature-table' }, [
          h('thead', { class: 'visually-hidden' }, [h('tr', {}, [h('th', { scope: 'col', text: 'Feature' }), h('th', { scope: 'col', text: 'What it does' })])]),
          h('tbody', {}, rows)
        ])
      ]));
    });
  }

  // The 404 page names the path that was asked for.
  var missing = document.getElementById('missing-path');
  if (missing) missing.textContent = location.pathname + location.search;
})();
