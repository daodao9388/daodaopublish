(function () {
  'use strict';

  const TOKEN_KEY = 'sg_admin_token';
  let token = localStorage.getItem(TOKEN_KEY) || '';
  let allMessages = [];
  let currentFilter = 'all';
  let islandChapters = [];

  const $ = (id) => document.getElementById(id);
  const scUrl = (u) => (window.sgUrl ? window.sgUrl(u) : u);

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtTime(ts) {
    const d = new Date(ts);
    if (isNaN(d.getTime())) return '';
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') +
      ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  let toastTimer;
  function toast(message) {
    const el = $('toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function showModal(html) {
    $('modalBox').innerHTML = html;
    $('modalMask').classList.add('show');
  }

  function closeModal() {
    $('modalMask').classList.remove('show');
    $('modalBox').innerHTML = '';
  }

  async function api(path, options) {
    const opts = options || {};
    const headers = Object.assign({ 'Content-Type': 'application/json' }, opts.headers || {});
    if (token) headers['x-auth-token'] = token;
    const response = await fetch(path, Object.assign({}, opts, { headers }));
    const data = await response.json().catch(() => ({ ok: false, error: '返回格式错误' }));
    if (response.status === 401 && path !== '/api/login') {
      logout();
      throw new Error('登录已过期，请重新登录');
    }
    return data;
  }

  function logout() {
    const oldToken = token;
    token = '';
    localStorage.removeItem(TOKEN_KEY);
    $('adminView').style.display = 'none';
    $('loginView').style.display = 'block';
    $('loginPassword').value = '';
    // 同时通知服务端销毁该会话，避免旧 token 仍然有效
    if (oldToken) {
      fetch('/api/logout', {
        method: 'POST',
        headers: { 'x-auth-token': oldToken },
        keepalive: true
      }).catch(() => {});
    }
  }

  function enterAdmin() {
    $('loginView').style.display = 'none';
    $('adminView').style.display = 'block';
    loadAll();
  }

  let homeEntries = [];

  function fillHome(home) {
    const fields = {
      siteTitle: 'f_siteTitle',
      heroEyebrow: 'f_heroEyebrow',
      heroTitle: 'f_heroTitle',
      heroTitleSize: 'f_heroTitleSize',
      heroSubtitle: 'f_heroSubtitle',
      footerText: 'f_footerText'
    };
    Object.keys(fields).forEach((key) => {
      $(fields[key]).value = home[key] || '';
    });
    const support = home.support || {};
    const pinned = home.pinnedLog || {};
    $('f_supportCoffee').value = support.coffeeText || pinned.coffeeText || '';
    $('f_supportQr').value = support.qrcode || pinned.qrcode || '';
    homeEntries = Array.isArray(home.entries) ? home.entries.map((e) => Object.assign({}, e)) : [];
    renderEntryAdminList();
  }

  function renderEntryAdminList() {
    const container = $('entryAdminList');
    if (!homeEntries.length) {
      container.innerHTML = '<div class="card"><p class="form-hint">暂无条目</p></div>';
      return;
    }
    container.innerHTML = homeEntries.map((e) => {
      const group = e.group === 'tool' ? '工具开发' : '游戏开发';
      const media = e.mediaType === 'video' ? '视频' : (e.mediaType === 'play' ? '全屏游戏' : (e.image ? '图片' : '占位'));
      return '<div class="list-item">' +
        '<div class="list-item-head"><div>' +
          '<div class="list-item-title">' + esc(e.menuTitle || e.title) + ' ' + esc(e.badge || '') + '</div>' +
          '<div class="list-item-meta">' + esc(group) + ' · ' + esc(e.title || '') + ' · ' + esc(media) + (e.date ? ' · ' + esc(e.date) : '') + '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button class="btn-sm primary" data-edit-entry="' + esc(e.id) + '">编辑日志</button>' +
          '<a class="btn-sm" href="/#/entry/' + encodeURIComponent(e.id) + '" target="_blank">查看前台 ↗</a>' +
        '</div></div></div>';
    }).join('');
    container.querySelectorAll('[data-edit-entry]').forEach((btn) => {
      btn.addEventListener('click', () => editEntryModal(btn.getAttribute('data-edit-entry')));
    });
  }

  function fillIsland(island) {
    const data = island || {};
    $('f_islandName').value = data.brandName || '';
    $('f_islandTagline').value = data.tagline || '';
    $('f_islandAbout').value = Array.isArray(data.about) ? data.about.join('\n\n') : '';
    islandChapters = Array.isArray(data.handbook) ? data.handbook.map((item) => Object.assign({}, item)) : [];
    renderChapters();
  }

  function renderChapters() {
    const container = $('chapterList');
    if (!islandChapters.length) {
      container.innerHTML = '<div style="color:#8e8e93;font-size:14px;padding:10px 0;">还没有章节。上手指南页面当前显示「暂无内容」，点右上角「新增章节」添加。</div>';
      return;
    }
    container.innerHTML = islandChapters.map((chapter, index) =>
      '<div class="list-item">' +
        '<div class="list-item-head"><div>' +
          '<div class="list-item-title">' + esc(chapter.no || String(index + 1).padStart(2, '0')) + ' · ' + esc(chapter.title || '未命名章节') + '</div>' +
          '<div class="list-item-meta">' + esc(chapter.desc || '（无简介）') + '</div>' +
        '</div><div class="row-actions" style="margin-top:0;">' +
          '<button class="btn-sm" data-chapter-edit="' + index + '">编辑</button>' +
          '<button class="btn-sm danger" data-chapter-del="' + index + '">删除</button>' +
        '</div></div>' +
      '</div>'
    ).join('');
  }

  function openChapterModal(index) {
    const isEdit = typeof index === 'number';
    const chapter = isEdit ? islandChapters[index] : {};
    showModal(
      '<h3>' + (isEdit ? '编辑章节' : '新增章节') + '</h3>' +
      '<div class="grid-2">' +
        '<div class="field"><label>序号</label><input id="m_chNo" value="' + esc(chapter.no || String(islandChapters.length + 1).padStart(2, '0')) + '" placeholder="01"></div>' +
        '<div class="field"><label>小标签（可留空）</label><input id="m_chSub" value="' + esc(chapter.sub || '') + '" placeholder="INSTALL"></div>' +
      '</div>' +
      '<div class="field"><label>标题</label><input id="m_chTitle" value="' + esc(chapter.title || '') + '" placeholder="安装与启动"></div>' +
      '<div class="field"><label>简介</label><input id="m_chDesc" value="' + esc(chapter.desc || '') + '" placeholder="一句话说明这一节讲什么"></div>' +
      '<div class="field"><label>正文（空行分段，以 - 开头的行显示为列表项）</label><textarea id="m_chBody" style="min-height:260px;">' + esc(chapter.body || '') + '</textarea></div>' +
      '<div class="modal-actions"><button class="btn-sm" id="m_cancel">取消</button>' +
      '<button class="btn-sm primary" id="m_save">保存</button></div>'
    );
    $('m_cancel').onclick = closeModal;
    $('m_save').onclick = () => {
      const title = $('m_chTitle').value.trim();
      if (!title) return toast('请填写章节标题');
      const next = {
        slug: chapter.slug || ('ch' + String(islandChapters.length + 1).padStart(2, '0')),
        no: $('m_chNo').value.trim(),
        sub: $('m_chSub').value.trim(),
        title,
        desc: $('m_chDesc').value.trim(),
        body: $('m_chBody').value
      };
      if (isEdit) islandChapters[index] = next;
      else islandChapters.push(next);
      renderChapters();
      closeModal();
      toast('章节已更新，别忘了点「保存小岛内容」');
    };
  }

  function renderLogs(logs) {
    const container = $('logAdminList');
    if (!logs || !logs.length) {
      container.innerHTML = '<div class="card" style="color:#8e8e93;">还没有发布日志，点击右上角「发布新日志」开始。</div>';
      return;
    }
    container.innerHTML = logs.map((log) =>
      '<div class="list-item">' +
        '<div class="list-item-head"><div>' +
          '<div class="list-item-title">' + esc(log.title) + '</div>' +
          '<div class="list-item-meta">' + esc(log.date) + '</div>' +
        '</div><div class="row-actions" style="margin-top:0;">' +
          '<button class="btn-sm" data-log-edit="' + esc(log.id) + '">编辑</button>' +
          '<button class="btn-sm danger" data-log-del="' + esc(log.id) + '">删除</button>' +
        '</div></div>' +
        '<div class="list-item-body">' + esc(plainText(log.content).slice(0, 300)) + '</div>' +
      '</div>'
    ).join('');
  }

  function renderAdminMessages() {
    const list = allMessages.filter((m) =>
      currentFilter === 'all' || (currentFilter === 'public' ? m.public : !m.public)
    );
    const container = $('messageAdminList');
    $('msgCount').textContent = allMessages.length;
    if (!list.length) {
      container.innerHTML = '<div class="card" style="color:#8e8e93;">当前筛选条件下没有留言。</div>';
      return;
    }
    container.innerHTML = list.map((m) => {
      const badges = '<span class="badge ' + (m.public ? 'public' : 'private') + '">' +
        (m.public ? '已公开' : '仅我可见') + '</span>' +
        (m.reply ? ' <span class="badge replied">已回复</span>' : '');
      return '<div class="list-item">' +
        '<div class="list-item-head"><div>' +
          '<div class="list-item-title">' + esc(m.username) + ' ' + badges + '</div>' +
          '<div class="list-item-meta">' + fmtTime(m.createdAt) + (m.ip ? ' · IP：' + esc(m.ip) : '') + '</div>' +
        '</div></div>' +
        '<div class="list-item-body">' + esc(m.content) + '</div>' +
        (m.reply ? '<div class="reply-box"><strong>我的回复：</strong>' + esc(m.reply) + '</div>' : '') +
        '<div class="row-actions">' +
          '<button class="btn-sm" data-act="reply" data-id="' + esc(m.id) + '">' + (m.reply ? '编辑回复' : '回复') + '</button>' +
          '<button class="btn-sm" data-act="public" data-id="' + esc(m.id) + '">' + (m.public ? '取消公开' : '设为公开') + '</button>' +
          '<button class="btn-sm danger" data-act="delete" data-id="' + esc(m.id) + '">删除</button>' +
        '</div></div>';
    }).join('');
  }

  async function loadAll() {
    try {
      const state = await api('/api/state');
      if (state.ok) {
        fillHome(state.home || {});
        renderLogs(state.logs || []);
      }
      const data = await api('/api/messages/all');
      if (data.ok) allMessages = data.messages || [];
      renderAdminMessages();
      const islandData = await api('/api/island');
      if (islandData.ok) fillIsland(islandData.island || {});
      await loadStats();
    } catch (e) {
      toast(e.message || '加载失败');
    }
  }

  async function loadStats() {
    try {
      const data = await api('/api/stats');
      if (!data.ok) return;
      const stats = data.stats || {};
      const days = Object.keys(stats).sort();
      const total = days.reduce((sum, day) => sum + stats[day], 0);
      $('statToday').textContent = stats[data.today] || 0;
      $('statTodayDate').textContent = data.today;
      $('statTotal').textContent = total;
      // 按日期计算 30 天边界（含今天），而非按记录条数
      const boundary = new Date(data.today + 'T00:00:00Z');
      boundary.setUTCDate(boundary.getUTCDate() - 29);
      const boundaryStr = boundary.toISOString().slice(0, 10);
      const recent = days.filter((d) => d >= boundaryStr);
      const older = days.filter((d) => d < boundaryStr);
      const renderRows = (list, max) => list.map((d) =>
        '<div class="stat-row">' +
          '<span class="stat-date">' + esc(d) + '</span>' +
          '<div class="stat-track"><div class="stat-bar" style="width:' + (stats[d] / max * 100).toFixed(1) + '%"></div></div>' +
          '<span class="stat-value">' + stats[d] + '</span>' +
        '</div>'
      ).join('');
      const maxAll = Math.max.apply(null, [1].concat(days.map((d) => stats[d])));
      $('statChart').innerHTML = recent.length
        ? renderRows(recent, maxAll)
        : '<p class="form-hint">暂无访问数据，有人打开首页后这里会显示。</p>';

      // 30 天前的数据：保留但默认折叠，点击才展开
      const wrap = $('statOlderWrap');
      const toggle = $('statOlderToggle');
      const olderChart = $('statOlderChart');
      if (older.length) {
        wrap.style.display = 'block';
        toggle.textContent = '查看更早的访问详情（' + older.length + ' 天）▾';
        olderChart.style.display = 'none';
        olderChart.innerHTML = renderRows(older, maxAll);
        toggle.onclick = () => {
          const shown = olderChart.style.display !== 'none';
          olderChart.style.display = shown ? 'none' : 'block';
          toggle.textContent = shown
            ? '查看更早的访问详情（' + older.length + ' 天）▾'
            : '收起更早的访问详情 ▴';
        };
      } else {
        wrap.style.display = 'none';
        olderChart.innerHTML = '';
      }
      await loadVisits();
    } catch (e) {
      // 统计加载失败不影响其他功能
    }
  }

  async function loadVisits() {
    try {
      const data = await api('/api/visits');
      const container = $('visitList');
      if (!data.ok || !data.visits || !data.visits.length) {
        container.innerHTML = '<p class="form-hint">暂无访问记录。</p>';
        return;
      }
      container.innerHTML = data.visits.map((v) =>
        '<div class="visit-row">' +
          '<span class="visit-ip">' + esc(v.ip || '未知') + '</span>' +
          '<span class="visit-region">' + esc(v.region || '未知地区') + '</span>' +
          '<span class="visit-time">' + fmtTime(v.time) + '</span>' +
        '</div>'
      ).join('');
    } catch (e) {
      $('visitList').innerHTML = '<p class="form-hint">访问记录加载失败。</p>';
    }
  }

  function plainText(html) {
    const box = document.createElement('div');
    box.innerHTML = String(html || '');
    return (box.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function openLogModal(log) {
    const today = new Date().toISOString().slice(0, 10);
    const initialHtml = log
      ? (log.format === 'html' ? log.content : esc(log.content).replace(/\n/g, '<br>'))
      : '';
    const colors = [
      ['#ffffff', '白色'], ['#c7c7cc', '浅灰'], ['#f5c542', '黄色'],
      ['#ff9f43', '橙色'], ['#ff6b6b', '红色'], ['#4ade80', '绿色'], ['#7ec8ff', '蓝色']
    ];

    showModal(
      '<h3>' + (log ? '编辑日志' : '发布新日志') + '</h3>' +
      '<div class="field"><label>标题</label><input id="m_logTitle" value="' + esc(log ? log.title : '') + '"></div>' +
      '<div class="field"><label>日期</label><input id="m_logDate" value="' + esc(log ? log.date : today) + '"></div>' +
      '<div class="field"><label>内容</label>' +
        '<div class="editor">' +
          '<div class="editor-toolbar" id="m_logToolbar">' +
            '<button type="button" class="ed-btn bold" data-cmd="bold" title="加粗">B</button>' +
            '<select class="ed-select" id="m_logSize" title="文字大小">' +
              '<option value="">字号</option>' +
              '<option value="14px">小</option>' +
              '<option value="16px">正文</option>' +
              '<option value="20px">大</option>' +
              '<option value="24px">特大</option>' +
              '<option value="30px">标题</option>' +
            '</select>' +
            '<span class="ed-swatches" title="文字颜色">' +
              colors.map(([color, name]) =>
                '<button type="button" class="ed-swatch" data-color="' + color + '" title="' + name + '" style="background:' + color + '"></button>'
              ).join('') +
            '</span>' +
            '<button type="button" class="ed-btn wider" data-act="image">插入图片</button>' +
            '<button type="button" class="ed-btn wider" data-act="clear">清除格式</button>' +
          '</div>' +
          '<div class="ed-area" id="m_logContent" contenteditable="true" data-placeholder="写点什么… 可粘贴截图"></div>' +
          '<input type="file" id="m_logImage" accept="image/png,image/jpeg,image/webp,image/gif" style="display:none">' +
        '</div>' +
        '<p class="form-hint" style="margin:8px 0 0;">先选中文字再点字号或颜色；图片支持上传或直接粘贴截图（单张不超过 4MB）。</p>' +
      '</div>' +
      '<div class="modal-actions"><button class="btn-sm" id="m_cancel">取消</button>' +
      '<button class="btn-sm primary" id="m_save">保存</button></div>'
    );

    const editor = $('m_logContent');
    editor.innerHTML = initialHtml;

    let savedRange = null;
    let uploading = false;

    function saveSelection() {
      const sel = window.getSelection();
      if (sel && sel.rangeCount && editor.contains(sel.anchorNode)) {
        savedRange = sel.getRangeAt(0).cloneRange();
      }
    }

    function restoreSelection() {
      editor.focus();
      if (!savedRange) return;
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(savedRange);
    }

    function wrapStyle(styleText) {
      editor.focus();
      const sel = window.getSelection();
      if (!sel || !sel.rangeCount || sel.isCollapsed) {
        toast('请先选中要修改的文字');
        return;
      }
      const range = sel.getRangeAt(0);
      const span = document.createElement('span');
      span.setAttribute('style', styleText);
      span.appendChild(range.extractContents());
      range.insertNode(span);
      sel.removeAllRanges();
      const outer = document.createRange();
      outer.selectNodeContents(span);
      sel.addRange(outer);
      savedRange = outer.cloneRange();
    }

    function insertImage(url) {
      restoreSelection();
      document.execCommand('insertHTML', false,
        '<img src="' + url + '" alt="" style="max-width:100%;border-radius:12px;display:block;margin:12px 0;">');
      saveSelection();
    }

    async function uploadFile(file) {
      if (!file) return;
      if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type)) return toast('只支持 PNG、JPG、WebP、GIF 图片');
      if (file.size > 4 * 1024 * 1024) return toast('图片不能超过 4MB');
      uploading = true;
      toast('图片上传中…');
      try {
        const dataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
        const data = await api('/api/upload', { method: 'POST', body: JSON.stringify({ data: dataUrl }) });
        if (!data.ok) throw new Error(data.error || '上传失败');
        insertImage(data.url);
        toast('图片已插入');
      } catch (error) {
        toast(error.message || '上传失败');
      } finally {
        uploading = false;
      }
    }

    const toolbar = $('m_logToolbar');
    toolbar.addEventListener('mousedown', (event) => {
      if (event.target.closest('button')) event.preventDefault();
    });
    toolbar.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.dataset.cmd === 'bold') {
        editor.focus();
        document.execCommand('bold');
        saveSelection();
      } else if (button.dataset.color) {
        wrapStyle('color:' + button.dataset.color);
      } else if (button.dataset.act === 'image') {
        saveSelection();
        $('m_logImage').click();
      } else if (button.dataset.act === 'clear') {
        editor.focus();
        document.execCommand('removeFormat');
      }
    });

    $('m_logSize').addEventListener('mousedown', saveSelection);
    $('m_logSize').addEventListener('change', (event) => {
      const size = event.target.value;
      event.target.value = '';
      if (!size) return;
      restoreSelection();
      wrapStyle('font-size:' + size);
    });

    $('m_logImage').addEventListener('change', (event) => {
      const file = event.target.files && event.target.files[0];
      event.target.value = '';
      uploadFile(file);
    });

    editor.addEventListener('paste', (event) => {
      const items = event.clipboardData && event.clipboardData.items;
      if (items) {
        for (let i = 0; i < items.length; i += 1) {
          if (items[i].type && items[i].type.indexOf('image/') === 0) {
            event.preventDefault();
            saveSelection();
            uploadFile(items[i].getAsFile());
            return;
          }
        }
      }
      const text = event.clipboardData && event.clipboardData.getData('text/plain');
      if (text) {
        event.preventDefault();
        document.execCommand('insertText', false, text);
      }
    });

    $('m_cancel').onclick = closeModal;
    $('m_save').onclick = async () => {
      if (uploading) return toast('图片上传中，请稍候');
      const content = editor.innerHTML.trim();
      if (!editor.textContent.trim() && !/<img\b/i.test(content)) return toast('请填写日志内容');
      const body = JSON.stringify({
        title: $('m_logTitle').value.trim(),
        date: $('m_logDate').value.trim(),
        content
      });
      const data = log
        ? await api('/api/logs/' + encodeURIComponent(log.id), { method: 'PUT', body })
        : await api('/api/logs', { method: 'POST', body });
      if (!data.ok) return toast(data.error || '保存失败');
      toast(log ? '日志已更新' : '日志已发布');
      closeModal();
      loadAll();
    };
  }

  function openReplyModal(message) {
    showModal(
      '<h3>回复 ' + esc(message.username) + '</h3>' +
      '<div class="field"><label>留言内容</label><div class="reply-box">' + esc(message.content) + '</div></div>' +
      '<div class="field"><label>你的回复</label><textarea id="m_reply" style="min-height:160px;">' + esc(message.reply || '') + '</textarea></div>' +
      '<div class="modal-actions"><button class="btn-sm" id="m_cancel">取消</button>' +
      '<button class="btn-sm primary" id="m_save">保存回复</button></div>'
    );
    $('m_cancel').onclick = closeModal;
    $('m_save').onclick = async () => {
      const data = await api('/api/messages/' + encodeURIComponent(message.id) + '/reply', {
        method: 'PUT',
        body: JSON.stringify({ reply: $('m_reply').value.trim() })
      });
      if (!data.ok) return toast(data.error || '保存失败');
      toast('回复已保存');
      closeModal();
      loadAll();
    };
  }

  // 登录
  $('loginBtn').onclick = async () => {
    const password = $('loginPassword').value;
    $('loginStatus').textContent = '验证中…';
    try {
      const data = await api('/api/login', {
        method: 'POST',
        body: JSON.stringify({ password })
      });
      if (!data.ok) {
        $('loginStatus').textContent = data.error || '登录失败';
        $('loginStatus').style.color = '#c5272d';
        return;
      }
      token = data.token;
      localStorage.setItem(TOKEN_KEY, token);
      $('loginStatus').textContent = '';
      enterAdmin();
    } catch (e) {
      $('loginStatus').textContent = e.message || '登录失败';
      $('loginStatus').style.color = '#c5272d';
    }
  };
  $('loginPassword').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') $('loginBtn').click();
  });

  $('logoutBtn').onclick = () => { logout(); toast('已退出登录'); };

  // Tab 切换
  document.querySelectorAll('.tab[data-tab]').forEach((tab) => {
    tab.onclick = () => {
      document.querySelectorAll('.tab[data-tab]').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.panel').forEach((p) => p.classList.remove('active'));
      $('panel-' + tab.dataset.tab).classList.add('active');
      if (tab.dataset.tab === 'stats') loadStats();
    };
  });

  // 首页设置保存
  $('saveHomeBtn').onclick = async () => {
    const body = {
      siteTitle: $('f_siteTitle').value,
      heroEyebrow: $('f_heroEyebrow').value,
      heroTitle: $('f_heroTitle').value,
      heroTitleSize: $('f_heroTitleSize').value.trim(),
      heroSubtitle: $('f_heroSubtitle').value,
      footerText: $('f_footerText').value,
      support: {
        coffeeText: $('f_supportCoffee').value,
        qrcode: $('f_supportQr').value.trim()
      }
    };
    const data = await api('/api/home', { method: 'PUT', body: JSON.stringify(body) });
    toast(data.ok ? '首页设置已保存' : (data.error || '保存失败'));
  };

  // 编辑游戏 / 工具日志
  function editEntryModal(id) {
    const entry = homeEntries.find((e) => e.id === id);
    if (!entry) return;
    const opt = (val, label, cur) => '<option value="' + val + '"' + (cur === val ? ' selected' : '') + '>' + label + '</option>';
    showModal(
      '<h3>编辑日志 · ' + esc(entry.menuTitle || entry.title) + '</h3>' +
      '<div class="grid-2">' +
        '<div class="field"><label>所属菜单</label><select id="e_group">' +
          opt('game', '游戏开发', entry.group) + opt('tool', '工具开发', entry.group) + '</select></div>' +
        '<div class="field"><label>媒体类型</label><select id="e_mediaType">' +
          opt('image', '图片', entry.mediaType) + opt('video', 'B站视频', entry.mediaType) +
          opt('play', '全屏游戏（可点击游玩）', entry.mediaType) + opt('none', '仅占位', entry.mediaType) +
        '</select></div>' +
      '</div>' +
      '<div class="grid-2">' +
        '<div class="field"><label>菜单显示名</label><input id="e_menuTitle" value="' + esc(entry.menuTitle || '') + '"></div>' +
        '<div class="field"><label>状态标记（如 ✅ / ⏱，可留空）</label><input id="e_badge" value="' + esc(entry.badge || '') + '"></div>' +
      '</div>' +
      '<div class="grid-2">' +
        '<div class="field"><label>日志标题</label><input id="e_title" value="' + esc(entry.title || '') + '"></div>' +
        '<div class="field"><label>日期</label><input id="e_date" value="' + esc(entry.date || '') + '" placeholder="2026-12-22"></div>' +
      '</div>' +
      '<div class="field"><label>主图 / 封面图</label><input id="e_image" value="' + esc(entry.image || '') + '" placeholder="/uploads/xxx.jpg">' +
        '<div style="display:flex;align-items:center;gap:12px;margin-top:10px;">' +
          '<img id="e_preview" src="' + (entry.image ? esc(scUrl(entry.image)) : '') + '" alt="预览" style="width:120px;height:auto;border-radius:10px;border:1px solid var(--line);display:' + (entry.image ? 'block' : 'none') + ';">' +
          '<label class="btn-sm" style="cursor:pointer;">上传图片<input type="file" id="e_file" accept="image/png,image/jpeg,image/webp,image/gif" style="display:none;"></label>' +
          '<span class="form-hint" style="margin:0;">支持 PNG/JPG/WebP/GIF，≤4MB</span>' +
        '</div></div>' +
      '<div class="grid-2">' +
        '<div class="field"><label>B站视频 BV 号</label><input id="e_videoBvid" value="' + esc(entry.videoBvid || '') + '" placeholder="BV1Any3zeETL"></div>' +
        '<div class="field"><label>视频原链接（备用）</label><input id="e_videoUrl" value="' + esc(entry.videoUrl || '') + '"></div>' +
      '</div>' +
      '<div class="field"><label>全屏游戏页面路径（媒体类型为「全屏游戏」时使用）</label><input id="e_playUrl" value="' + esc(entry.playUrl || '') + '" placeholder="/game3/index.html"></div>' +
      '<div class="field"><label>日志正文（每行一段，以 - 开头的行显示为列表项）</label><textarea id="e_content" style="min-height:220px;">' + esc(entry.content || '') + '</textarea></div>' +
      '<div class="grid-2">' +
        '<div class="field"><label><input type="checkbox" id="e_showSupport" style="width:auto;margin-right:6px;"' + (entry.showSupport !== false ? ' checked' : '') + '>日志底部显示打赏</label></div>' +
        '<div class="field"><label><input type="checkbox" id="e_showDownload" style="width:auto;margin-right:6px;"' + (entry.showDownload !== false ? ' checked' : '') + '>日志底部显示网盘下载</label></div>' +
      '</div>' +
      '<div class="field"><label>打赏配文（留空用全局设置）</label><textarea id="e_coffeeText" style="min-height:70px;">' + esc(entry.coffeeText || '') + '</textarea></div>' +
      '<div class="field"><label>收款码路径（留空用全局设置）</label><input id="e_qrcode" value="' + esc(entry.qrcode || '') + '"></div>' +
      '<div class="grid-2">' +
        '<div class="field"><label>下载标题</label><input id="e_downloadTitle" value="' + esc(entry.downloadTitle || '') + '"></div>' +
        '<div class="field"><label>提取码</label><input id="e_downloadCode" value="' + esc(entry.downloadCode || '') + '"></div>' +
      '</div>' +
      '<div class="field"><label>网盘下载链接</label><input id="e_downloadUrl" value="' + esc(entry.downloadUrl || '') + '" placeholder="https://pan.baidu.com/s/..."></div>' +
      '<div class="modal-actions">' +
        '<button class="btn-sm" id="cancelEntryBtn">取消</button>' +
        '<button class="btn-sm primary" id="saveEntryBtn">保存这条日志</button>' +
      '</div>'
    );
    $('cancelEntryBtn').onclick = closeModal;
    $('e_file').addEventListener('change', async (event) => {
      const file = event.target.files && event.target.files[0];
      event.target.value = '';
      if (!file) return;
      if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type)) return toast('只支持 PNG、JPG、WebP、GIF 图片');
      if (file.size > 4 * 1024 * 1024) return toast('图片不能超过 4MB');
      toast('图片上传中…');
      try {
        const dataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
        const data = await api('/api/upload', { method: 'POST', body: JSON.stringify({ data: dataUrl }) });
        if (!data.ok) throw new Error(data.error || '上传失败');
        $('e_image').value = data.url;
        $('e_preview').src = scUrl(data.url);
        $('e_preview').style.display = 'block';
        toast('图片已上传，点击「保存这条日志」生效');
      } catch (error) { toast(error.message || '上传失败'); }
    });
    $('saveEntryBtn').onclick = async () => {
      const updated = Object.assign({}, entry, {
        group: $('e_group').value,
        mediaType: $('e_mediaType').value,
        menuTitle: $('e_menuTitle').value.trim() || $('e_title').value.trim(),
        badge: $('e_badge').value.trim(),
        title: $('e_title').value.trim(),
        date: $('e_date').value.trim(),
        image: $('e_image').value.trim(),
        videoBvid: $('e_videoBvid').value.trim(),
        videoUrl: $('e_videoUrl').value.trim(),
        playUrl: $('e_playUrl').value.trim(),
        content: $('e_content').value,
        showSupport: $('e_showSupport').checked,
        showDownload: $('e_showDownload').checked,
        coffeeText: $('e_coffeeText').value,
        qrcode: $('e_qrcode').value.trim(),
        downloadTitle: $('e_downloadTitle').value.trim(),
        downloadUrl: $('e_downloadUrl').value.trim(),
        downloadCode: $('e_downloadCode').value.trim()
      });
      const idx = homeEntries.findIndex((e) => e.id === id);
      if (idx >= 0) homeEntries[idx] = updated;
      const data = await api('/api/home', { method: 'PUT', body: JSON.stringify({ entries: homeEntries }) });
      if (data.ok) {
        homeEntries = (data.home && data.home.entries) ? data.home.entries : homeEntries;
        renderEntryAdminList();
        closeModal();
        toast('日志已保存');
      } else {
        toast(data.error || '保存失败');
      }
    };
  }

  // 小岛内容保存
  $('saveIslandBtn').onclick = async () => {
    const body = {
      island: {
        brandName: $('f_islandName').value.trim(),
        tagline: $('f_islandTagline').value.trim(),
        about: $('f_islandAbout').value.split(/\n{2,}/).map((item) => item.trim()).filter(Boolean),
        handbook: islandChapters
      }
    };
    const data = await api('/api/island', { method: 'PUT', body: JSON.stringify(body) });
    if (!data.ok) return toast(data.error || '保存失败');
    toast('小岛内容已保存');
    fillIsland(data.island || {});
  };

  $('newChapterBtn').onclick = () => openChapterModal();
  $('chapterList').addEventListener('click', (event) => {
    const editIndex = event.target.getAttribute('data-chapter-edit');
    const delIndex = event.target.getAttribute('data-chapter-del');
    if (editIndex !== null) {
      openChapterModal(Number(editIndex));
    } else if (delIndex !== null) {
      const index = Number(delIndex);
      if (!confirm('确定删除「' + (islandChapters[index].title || '未命名章节') + '」吗？')) return;
      islandChapters.splice(index, 1);
      renderChapters();
      toast('章节已删除，别忘了点「保存小岛内容」');
    }
  });

  // 日志操作
  $('newLogBtn').onclick = () => openLogModal(null);
  $('logAdminList').addEventListener('click', async (event) => {
    const editId = event.target.getAttribute('data-log-edit');
    const delId = event.target.getAttribute('data-log-del');
    if (editId) {
      const log = (await api('/api/logs')).logs.find((x) => x.id === editId);
      if (log) openLogModal(log);
    } else if (delId) {
      if (!confirm('确定删除这条日志吗？此操作不可恢复。')) return;
      const data = await api('/api/logs/' + encodeURIComponent(delId), { method: 'DELETE' });
      if (!data.ok) return toast(data.error || '删除失败');
      toast('日志已删除');
      loadAll();
    }
  });

  // 留言筛选
  document.querySelectorAll('.tab[data-filter]').forEach((tab) => {
    tab.onclick = () => {
      document.querySelectorAll('.tab[data-filter]').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      currentFilter = tab.dataset.filter;
      renderAdminMessages();
    };
  });

  // 留言操作
  $('messageAdminList').addEventListener('click', async (event) => {
    const button = event.target.closest('button[data-act]');
    if (!button) return;
    const id = button.dataset.id;
    const message = allMessages.find((m) => m.id === id);
    if (!message) return;
    if (button.dataset.act === 'reply') {
      openReplyModal(message);
    } else if (button.dataset.act === 'public') {
      const data = await api('/api/messages/' + encodeURIComponent(id) + '/public', {
        method: 'PUT',
        body: JSON.stringify({ public: !message.public })
      });
      if (!data.ok) return toast(data.error || '操作失败');
      toast(message.public ? '已取消公开' : '留言已公开到网站');
      loadAll();
    } else if (button.dataset.act === 'delete') {
      if (!confirm('确定删除这条留言吗？此操作不可恢复。')) return;
      const data = await api('/api/messages/' + encodeURIComponent(id), { method: 'DELETE' });
      if (!data.ok) return toast(data.error || '删除失败');
      toast('留言已删除');
      loadAll();
    }
  });

  // 修改密码
  $('savePasswordBtn').onclick = async () => {
    const next = $('newPassword').value.trim();
    const confirm = $('confirmPassword').value.trim();
    if (next.length < 4) return toast('密码至少 4 位');
    if (next !== confirm) return toast('两次输入不一致');
    const data = await api('/api/password', { method: 'PUT', body: JSON.stringify({ password: next }) });
    if (!data.ok) return toast(data.error || '保存失败');
    $('newPassword').value = '';
    $('confirmPassword').value = '';
    toast('密码已更新');
  };

  $('modalMask').addEventListener('click', (event) => {
    if (event.target === $('modalMask')) closeModal();
  });

  // 每次打开管理页都清除本地登录态，必须重新输入密码
  (function init() {
    logout();
  })();
})();
