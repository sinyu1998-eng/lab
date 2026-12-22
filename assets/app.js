/* CloudSail Lab · 由 lab.json 驱动的静态渲染，零依赖、只读 */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* CPK 运行时：实验号与 A/B 变体，缺失时如实显示 unknown */
  function cpkInfo() {
    var c = window.CPK || {};
    return { exp: c.experiment || 'EXP-00', variant: c.variant || 'unknown', ver: (c.config || {}).version || 'unknown' };
  }
  function paintCpk() {
    var i = cpkInfo();
    var p = $('#exp-pill');
    if (p) { p.className = 'pill ok'; p.textContent = i.exp + ' · 分桶 ' + i.variant + ' · CPK v' + i.ver; }
    var f = $('#foot-exp');
    if (f) f.textContent = i.exp + ' / ' + i.variant + ' / CPK v' + i.ver;
  }

  function renderMetrics(d) {
    $('#snapshot-note').textContent = '快照 ' + d.lab.generated_at;
    $('#metrics-grid').innerHTML = d.metrics.map(function (m) {
      return '<div class="metric"><div class="v">' + esc(m.value) + '</div><div class="l">' + esc(m.label) +
        '</div><div class="s">' + esc(m.source) + '</div></div>';
    }).join('');
  }

  function renderTracks(d) {
    var grid = $('#track-grid');
    function draw(filter) {
      var list = d.tracks.filter(function (t) {
        if (filter === 'all') return true;
        var live = t.assets.some(function (a) { return a.tag === '已上线'; });
        if (filter === 'live') return live;
        return /规格|内容|设计|未复现/.test(t.state);
      });
      grid.innerHTML = list.map(function (t) {
        return '<article class="track" data-id="' + esc(t.id) + '">' +
          '<div class="tid">' + esc(t.id) + ' · ' + esc(t.state) + '</div>' +
          '<h3>' + esc(t.name) + '</h3><div class="en">' + esc(t.en) + '</div>' +
          '<p class="q">' + esc(t.question) + '</p>' +
          '<div class="st">当前状态：' + esc(t.state) + '</div>' +
          '<ul class="assets">' + t.assets.map(function (a) {
            return '<li><a href="' + esc(a.url) + '" target="_blank" rel="noopener">' + esc(a.name) +
              '</a><span class="tag">' + esc(a.tag) + '</span></li>';
          }).join('') + '</ul>' +
          '<div class="ev">证据 / ' + esc(t.evidence) + '</div></article>';
      }).join('') || '<p style="font-size:13px;color:var(--muted)">该筛选下暂无方向。</p>';
    }
    draw('all');
    Array.prototype.forEach.call(document.querySelectorAll('#track-filters .fbtn'), function (b) {
      b.addEventListener('click', function () {
        Array.prototype.forEach.call(document.querySelectorAll('#track-filters .fbtn'), function (x) { x.classList.remove('on'); });
        b.classList.add('on'); draw(b.dataset.f);
      });
    });
  }

  function renderRest(d) {
    $('#level-grid').innerHTML = d.repro_levels.map(function (l) {
      return '<div class="level"><div class="lv">' + esc(l.level) + '</div><h4>' + esc(l.name) +
        '</h4><div class="cur">' + esc(l.current) + '</div><p>' + esc(l.criteria) + '</p></div>';
    }).join('');
    var fp = d.funding_posture;
    $('#market-fact').innerHTML = '<strong>市场事实（可核验，非本项目主张）：</strong>' + esc(fp.marketFact) +
      '<span class="gap"><strong>缺口：</strong>' + esc(fp.gap) + '</span>';
    $('#say-list').innerHTML = fp.sayable.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    $('#no-list').innerHTML = fp.unsayable.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    $('#verify-rows').innerHTML = d.verification_history.map(function (v) {
      return '<div class="row"><span class="r1">' + esc(v.result) + '</span><span class="r2">' + esc(v.when) +
        '</span><span>' + esc(v.name) + ' <span style="color:var(--muted);font-family:var(--mono);font-size:11px">' +
        esc(v.note) + '</span></span></div>';
    }).join('');
    var st = $('#status-pills');
    d.lab.boundary.forEach(function (b) {
      var s = document.createElement('span'); s.className = 'pill warn'; s.textContent = b; st.appendChild(s);
    });
  }

  fetch('lab.json', { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error('lab.json HTTP ' + r.status); return r.json(); })
    .then(function (d) { renderMetrics(d); renderTracks(d); renderRest(d); paintCpk(); })
    .catch(function (e) {
      $('#metrics-grid').innerHTML = '<p style="font-size:13px;color:#8a5a24">lab.json 读取失败：' + esc(e.message) + '（不生成兜底假数据）</p>';
      paintCpk();
    });

  /* kit 可能晚于本脚本加载，补一次延迟刷新 */
  setTimeout(paintCpk, 1200);
})();
