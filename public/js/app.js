(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var scUrl = function (u) { return window.sgUrl ? window.sgUrl(u) : u; };
  var inlineEntry = function (id) {
    return (window.SG_INLINE_ASSETS && window.SG_INLINE_ASSETS['entry_' + id]) || '';
  };
  var state = { home: {}, entries: [], logs: [], messages: [] };
  var game3Url = '/game3/standalone.html';

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  function formatTime(ts) {
    var d = new Date(ts);
    if (isNaN(d.getTime())) return '';
    return d.getFullYear() + '.' + pad2(d.getMonth() + 1) + '.' + pad2(d.getDate());
  }

  // 兼容旧内核的 JSON 请求（不依赖 fetch / Promise）
  function requestJson(url, method, body, cb) {
    var xhr = new XMLHttpRequest();
    try {
      xhr.open(method || 'GET', scUrl(url), true);
      xhr.setRequestHeader('Content-Type', 'application/json');
      xhr.onreadystatechange = function () {
        if (xhr.readyState !== 4) return;
        var data = {};
        try { data = JSON.parse(xhr.responseText); } catch (e) { data = { ok: false }; }
        cb(data, xhr.status);
      };
      xhr.onerror = function () { cb({ ok: false }, 0); };
      xhr.send(body !== undefined ? JSON.stringify(body) : null);
    } catch (e) {
      cb({ ok: false }, 0);
    }
  }

  function renderArticle(text) {
    var lines = String(text || '').split('\n');
    var html = '';
    var inList = false;
    for (var i = 0; i < lines.length; i++) {
      var trimmed = lines[i].trim();
      if (!trimmed) {
        if (inList) { html += '</ul>'; inList = false; }
        continue;
      }
      if (trimmed.charAt(0) === '-') {
        if (!inList) { html += '<ul>'; inList = true; }
        html += '<li>' + escapeHtml(trimmed.replace(/^-\s*/, '')) + '</li>';
      } else {
        if (inList) { html += '</ul>'; inList = false; }
        var isNote = /^(声明|再次感谢|感谢|免责|注：)/.test(trimmed);
        html += '<p' + (isNote ? ' class="article-note"' : '') + '>' + escapeHtml(trimmed) + '</p>';
      }
    }
    if (inList) html += '</ul>';
    return html;
  }

  // 渐入动效（旧内核直接显示）
  var revealObserver = null;
  if (typeof IntersectionObserver !== 'undefined') {
    revealObserver = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('in');
          revealObserver.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' });
  }
  function observeReveals(root) {
    var list = (root || document).querySelectorAll('.reveal:not(.in)');
    if (!revealObserver) {
      for (var i = 0; i < list.length; i++) list[i].classList.add('in');
      return;
    }
    for (var j = 0; j < list.length; j++) revealObserver.observe(list[j]);
  }

  // 首页文字与全局打赏配置
  function renderHome(home) {
    $('navTitle').textContent = home.siteTitle || '刀刀发布站';
    $('heroEyebrow').textContent = home.heroEyebrow || '';
    $('heroTitle').textContent = home.heroTitle || '刀刀发布站·免费发布';
    var titleSize = Number(home.heroTitleSize);
    $('heroTitle').style.fontSize = titleSize > 0 ? titleSize + 'px' : '';
    $('heroSubtitle').textContent = home.heroSubtitle || '业余开发，自娱自乐。';
    $('footerText').textContent = home.footerText || '';
    var support = home.support || {};
    var pinned = home.pinnedLog || {};
    $('coffeeText').textContent = support.coffeeText || pinned.coffeeText || '';
    var qrSrc = $('qrImage').getAttribute('src');
    if (!qrSrc || qrSrc.indexOf('data:') !== 0) {
      if (support.qrcode || pinned.qrcode) $('qrImage').src = scUrl(support.qrcode || pinned.qrcode);
    }
  }

  // 生成下拉菜单：游戏开发 / 工具开发
  function renderMenus(entries) {
    var groups = { game: $('menuGames').querySelector('.dropdown-inner'), tool: $('menuTools').querySelector('.dropdown-inner') };
    Object.keys(groups).forEach(function (g) {
      var list = [];
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].group === g) list.push(entries[i]);
      }
      if (!list.length) {
        groups[g].innerHTML = '<div class="dropdown-empty">暂无内容</div>';
        return;
      }
      var html = '';
      for (var j = 0; j < list.length; j++) {
        var e = list[j];
        html += '<a class="dropdown-item" href="#/entry/' + encodeURIComponent(e.id) + '">' +
          '<span class="dropdown-item-title">' + escapeHtml(e.menuTitle || e.title) + '</span>' +
          (e.badge ? '<span class="dropdown-item-badge">' + escapeHtml(e.badge) + '</span>' : '') +
          '</a>';
      }
      groups[g].innerHTML = html;
    });
  }

  // 下拉菜单交互：参考苹果官网的悬浮意图（延迟关闭 + 悬停桥接 + 点击固定）
  function initDropdowns() {
    var cells = document.querySelectorAll('.portal-cell.has-menu');
    var pinned = null;
    var closeTimer = null;

    function closeAll() {
      if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
      pinned = null;
      for (var k = 0; k < cells.length; k++) {
        cells[k].classList.remove('open');
        var t = cells[k].querySelector('.portal-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      }
    }
    function openCell(cell) {
      if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
      for (var k = 0; k < cells.length; k++) {
        if (cells[k] !== cell) {
          cells[k].classList.remove('open');
          var other = cells[k].querySelector('.portal-trigger');
          if (other) other.setAttribute('aria-expanded', 'false');
        }
      }
      cell.classList.add('open');
      var trigger = cell.querySelector('.portal-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'true');
    }
    function scheduleClose(cell) {
      if (pinned === cell) return;
      if (closeTimer) clearTimeout(closeTimer);
      closeTimer = setTimeout(function () {
        if (pinned !== cell) {
          cell.classList.remove('open');
          var trigger = cell.querySelector('.portal-trigger');
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
        }
        closeTimer = null;
      }, 320);
    }

    for (var i = 0; i < cells.length; i++) {
      (function (cell) {
        var trigger = cell.querySelector('.portal-trigger');
        var dropdown = cell.querySelector('.portal-dropdown');

        cell.addEventListener('mouseenter', function () { openCell(cell); });
        cell.addEventListener('mouseleave', function () { scheduleClose(cell); });
        if (dropdown) {
          dropdown.addEventListener('mouseenter', function () { openCell(cell); });
          dropdown.addEventListener('mouseleave', function () { scheduleClose(cell); });
        }
        trigger.addEventListener('click', function (ev) {
          ev.preventDefault();
          if (pinned === cell) {
            closeAll();
          } else {
            pinned = cell;
            openCell(cell);
          }
        });
        cell.addEventListener('click', function (ev) {
          var t = ev.target;
          if (t && t.className && String(t.className).indexOf('dropdown-item') >= 0) closeAll();
        });
      })(cells[i]);
    }
    document.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      if (!t.closest('.portal-cell.has-menu')) closeAll();
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') closeAll();
    });
  }

  function entryImage(entry) {
    return inlineEntry(entry.id) || scUrl(entry.image || '');
  }

  function qrImageSrc(entry, home) {
    var support = home.support || {};
    var pinned = home.pinnedLog || {};
    var staticQr = $('qrImage') && $('qrImage').getAttribute('src');
    if (staticQr && staticQr.indexOf('data:') === 0) return staticQr;
    return scUrl(entry.qrcode || support.qrcode || pinned.qrcode || '/assets/qrcode.jpg');
  }

  function renderEntryMedia(entry) {
    var mediaType = entry.mediaType || (entry.videoBvid ? 'video' : (entry.image ? 'image' : 'none'));
    if (mediaType === 'video' && entry.videoBvid) {
      var src = 'https://player.bilibili.com/player.html?bvid=' + encodeURIComponent(entry.videoBvid) +
        '&page=1&high_quality=1&danmaku=0';
      var link = entry.videoUrl || ('https://www.bilibili.com/video/' + entry.videoBvid + '/');
      return '<div class="entry-video-wrap">' +
        '<iframe src="' + escapeHtml(src) + '" title="' + escapeHtml(entry.title) + ' 演示视频" ' +
        'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" ' +
        'allowfullscreen scrolling="no" frameborder="0"></iframe></div>' +
        '<div class="video-link-row"><a href="' + escapeHtml(link) + '" target="_blank" rel="noopener">在哔哩哔哩观看原视频 ↗</a></div>';
    }
    if (mediaType === 'play' && entry.image) {
      return '<button class="entry-play-cover" type="button" data-play="1" aria-label="全屏游玩 ' + escapeHtml(entry.title) + '">' +
        '<img src="' + escapeHtml(entryImage(entry)) + '" alt="' + escapeHtml(entry.title) + '">' +
        '<span class="play-overlay"><span class="play-icon">▶</span><span class="play-label">点击全屏开玩</span></span>' +
        '</button>';
    }
    if (entry.image) {
      return '<div class="entry-image-wrap"><img src="' + escapeHtml(entryImage(entry)) + '" alt="' + escapeHtml(entry.title) + '"></div>';
    }
    return '<div class="entry-placeholder"><span>❖</span><p>图片与资料整理中，敬请期待</p></div>';
  }

  function renderEntryActions(entry, home) {
    var showSupport = entry.showSupport !== false;
    var showDownload = entry.showDownload !== false;
    var support = home.support || {};
    var pinned = home.pinnedLog || {};

    // 战国梭哈等纯网页即玩条目：不需要打赏与网盘下载
    if (!showSupport && !showDownload) {
      return '<div class="entry-play-cta">' +
        '<button class="btn btn-primary btn-xl" type="button" data-play="1">点开即玩 · 全屏游戏 <span>⛶</span></button>' +
        '<p>无需下载，点击即可全屏开玩</p></div>';
    }

    var html = '<div class="entry-action-grid">';
    if (showSupport) {
      html += '<div class="entry-action-card">' +
        '<div class="action-card-label">☕ 打赏支持</div>' +
        '<p class="action-card-text">' + escapeHtml(entry.coffeeText || support.coffeeText || pinned.coffeeText || '业余开发，免费发布。如果喜欢，欢迎请我喝杯咖啡。') + '</p>' +
        '<div class="action-qr"><img src="' + escapeHtml(qrImageSrc(entry, home)) + '" alt="收款码"><span>扫码打赏</span></div>' +
        '</div>';
    }
    if (showDownload) {
      var url = entry.downloadUrl || '';
      html += '<div class="entry-action-card entry-download-card">' +
        '<div class="action-card-label">⬇ 网盘下载</div>' +
        '<h4 class="action-card-title">' + escapeHtml(entry.downloadTitle || entry.title || '游戏下载') + '</h4>' +
        '<p class="action-card-text">' + (url ? '免费下载，点击下方按钮前往网盘。' : '网盘链接待更新，请在后台填入后发布。') + '</p>' +
        (url
          ? '<a class="download-btn" href="' + escapeHtml(url) + '" target="_blank" rel="noopener">前往百度网盘 <span>↗</span></a>'
          : '<span class="download-btn disabled">网盘链接待更新</span>') +
        (entry.downloadCode ? '<span class="code-chip">提取码：' + escapeHtml(entry.downloadCode) + '</span>' : '') +
        '</div>';
    }
    html += '</div>';
    return html;
  }

  function renderEntry(entry, home) {
    var groupLabel = entry.group === 'tool' ? '工具开发' : '游戏开发';
    $('entryKicker').innerHTML = escapeHtml(groupLabel) +
      (entry.badge ? ' <span class="entry-badge">' + escapeHtml(entry.badge) + '</span>' : '');
    $('entryTitle').textContent = entry.title || entry.menuTitle || '';
    $('entryDate').textContent = entry.date ? '发布于 ' + entry.date : '';
    $('entryMedia').innerHTML = renderEntryMedia(entry);
    $('entryArticle').innerHTML = renderArticle(entry.content || '');
    $('entryActions').innerHTML = renderEntryActions(entry, home);
    $('gameFsTitle').textContent = entry.title || '游戏';
    game3Url = entry.playUrl || '/game3/index.html';
    if (game3Url.indexOf('/game3/') === 0) game3Url = '/game3/standalone.html';

    // 同类条目快捷切换
    var others = [];
    for (var i = 0; i < state.entries.length; i++) {
      if (state.entries[i].id !== entry.id && state.entries[i].group === entry.group) others.push(state.entries[i]);
    }
    if (others.length) {
      var sw = '<span class="entry-switch-label">继续浏览' + escapeHtml(groupLabel) + '</span>';
      for (var j = 0; j < others.length; j++) {
        sw += '<a class="entry-switch-link" href="#/entry/' + encodeURIComponent(others[j].id) + '">' +
          escapeHtml(others[j].menuTitle || others[j].title) + ' <span>→</span></a>';
      }
      $('entrySwitch').innerHTML = sw;
    } else {
      $('entrySwitch').innerHTML = '';
    }

    observeReveals($('entryView'));
    // 绑定全屏按钮
    var plays = $('entryView').querySelectorAll('[data-play]');
    for (var k = 0; k < plays.length; k++) {
      plays[k].addEventListener('click', openGameFullscreen);
    }
  }

  function renderLogContent(log) {
    if (log.format === 'html' && log.content) return log.content;
    var text = escapeHtml(log.content || '');
    return text ? '<p>' + text.replace(/\n/g, '<br>') + '</p>' : '';
  }

  function renderLogs(logs) {
    var container = $('logList');
    if (!logs || !logs.length) {
      container.innerHTML = '<p class="empty-state">日志整理中，稍后更新。</p>';
      return;
    }
    var html = '';
    for (var i = 0; i < logs.length; i++) {
      var log = logs[i];
      html += '<article class="timeline-item reveal">' +
        '<div class="timeline-date">' + escapeHtml(log.date) + '</div>' +
        '<h3 class="timeline-title">' + escapeHtml(log.title) + '</h3>' +
        '<div class="timeline-content">' + renderLogContent(log) + '</div>' +
        '</article>';
    }
    container.innerHTML = html;
    observeReveals(container);
  }

  function renderMessages(messages) {
    var container = $('messageList');
    if (!messages || !messages.length) {
      container.innerHTML = '<div class="msg-card" style="text-align:center;color:#8e8e93;">还没有公开的留言，来抢个沙发吧。</div>';
      return;
    }
    var html = '';
    for (var i = 0; i < messages.length; i++) {
      var msg = messages[i];
      var initial = escapeHtml((msg.username || '游').charAt(0).toUpperCase());
      var item = '<article class="msg-card reveal">' +
        '<div class="msg-head"><div class="avatar">' + initial + '</div><div>' +
        '<div class="msg-name">' + escapeHtml(msg.username) + '</div>' +
        '<div class="msg-time">' + formatTime(msg.createdAt) + '</div></div></div>' +
        '<p class="msg-text">' + escapeHtml(msg.content) + '</p>';
      if (msg.reply) {
        item += '<div class="msg-reply"><div class="msg-reply-label">站长回复</div>' +
          '<p class="msg-reply-text">' + escapeHtml(msg.reply) + '</p></div>';
      }
      html += item + '</article>';
    }
    container.innerHTML = html;
    observeReveals(container);
  }

  // hash 路由：#/entry/<id> 进入日志页，其余回首页并定位锚点
  function handleRoute() {
    var hash = String(location.hash || '');
    var match = hash.match(/^#\/entry\/([^?&]+)/);
    if (match) {
      var id = decodeURIComponent(match[1]);
      var entry = null;
      for (var i = 0; i < state.entries.length; i++) {
        if (state.entries[i].id === id) { entry = state.entries[i]; break; }
      }
      if (entry) {
        $('homeView').style.display = 'none';
        $('entryView').style.display = 'block';
        renderEntry(entry, state.home);
        window.scrollTo(0, 0);
        return;
      }
    }
    $('entryView').style.display = 'none';
    $('homeView').style.display = 'block';
    var anchor = hash.replace(/^#\/?/, '').split('?')[0];
    if (anchor && anchor !== 'top' && $('' + anchor)) {
      setTimeout(function () {
        var el = $('' + anchor);
        if (!el) return;
        try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        catch (e) { window.scrollTo(0, el.offsetTop - 70); }
      }, 60);
    } else {
      window.scrollTo(0, 0);
    }
    observeReveals($('homeView'));
  }

  function applyState(data) {
    state.home = data.home || {};
    state.entries = Array.isArray(state.home.entries) ? state.home.entries : [];
    state.logs = data.logs || [];
    state.messages = data.messages || [];
    renderHome(state.home);
    renderMenus(state.entries);
    renderLogs(state.logs);
    renderMessages(state.messages);
    handleRoute();
    observeReveals();
  }

  // 优先使用 Node 服务的动态 API；纯静态部署（如 Cloudflare Pages）时回退到静态数据
  function loadState() {
    requestJson('/api/state', 'GET', undefined, function (data) {
      if (data && data.ok) {
        applyState(data);
        return;
      }
      requestJson('/data/state.json', 'GET', undefined, function (staticData) {
        if (staticData && staticData.ok) {
          applyState(staticData);
        } else {
          $('heroSubtitle').textContent = '内容加载失败，请刷新页面重试。';
        }
      });
    });
  }

  $('messageForm').addEventListener('submit', function (event) {
    event.preventDefault();
    var status = $('formStatus');
    var button = $('submitBtn');
    var username = $('username').value.trim();
    var content = $('content').value.trim();
    if (!username || !content) return;
    button.disabled = true;
    status.textContent = '发送中…';
    status.style.color = '#8e8e93';
    requestJson('/api/messages', 'POST', { username: username, content: content }, function (data) {
      button.disabled = false;
      if (data && data.ok) {
        status.textContent = '留言已收到，感谢反馈！经站长回复并公开后会显示在这里。';
        status.style.color = '#1a7f37';
        $('messageForm').reset();
      } else {
        var err = (data && data.error) || '';
        status.textContent = err
          ? '发送失败：' + err
          : '当前为纯静态展示版，留言需部署 Node 后端后使用。';
        status.style.color = '#c5272d';
      }
    });
  });

  // 全屏游玩（旧内核提示）
  function supportsModernGame() {
    try {
      return typeof Promise !== 'undefined' && typeof Symbol !== 'undefined';
    } catch (e) { return false; }
  }
  function openGameFullscreen() {
    if (!supportsModernGame()) {
      alert('当前为旧版兼容内核，无法运行《日本战国梭哈》网页版。请切换到「高速模式」或使用 Edge / Chrome 打开。');
      return;
    }
    $('gameFsFrame').src = scUrl(game3Url);
    $('gameFullscreen').classList.add('show');
    $('gameFullscreen').setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeGameFullscreen() {
    $('gameFullscreen').classList.remove('show');
    $('gameFullscreen').setAttribute('aria-hidden', 'true');
    $('gameFsFrame').src = '';
    document.body.style.overflow = '';
  }
  $('gameFsClose').addEventListener('click', closeGameFullscreen);
  $('backHomeBtn').addEventListener('click', function () { location.hash = '#/'; });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && $('gameFullscreen').classList.contains('show')) closeGameFullscreen();
  });
  window.addEventListener('hashchange', handleRoute);
  window.addEventListener('scroll', function () {
    $('topbar').classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  initDropdowns();
  observeReveals();
  loadState();
})();
