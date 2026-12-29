/* ==========================================================
   战国梭哈 · 界面与游戏流程
   ========================================================== */
(function () {
  'use strict';

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const SAVE_KEY = 'sengoku_stud_save_v2';
  const ANTE = 100;
  const MAX_RAISES = 4;

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const fmt = (n) => Number(n).toLocaleString('zh-CN');
  const randInt = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const randChips = () => randInt(30, 50) * 100;

  let state = null;
  let currentScreen = 'roster';
  let fromRosterOrigin = null;
  let rosterPreviewId = null;
  let game = null;
  let handRunning = false;
  let humanResolver = null;
  let selectedChip = 200;
  let bubbles = {};
  let logs = [];
  let toastBusy = false;
  const toastQueue = [];
  let audioCtx = null;

  // ----------------------------------------------------------
  // 缩放适配
  // ----------------------------------------------------------
  function fitStage() {
    const stage = $('#stage');
    const s = Math.min(window.innerWidth / 1280, window.innerHeight / 760);
    stage.style.transform = 'scale(' + s + ')';
  }

  // ----------------------------------------------------------
  // 音效（WebAudio 合成，无外部资源）
  // ----------------------------------------------------------
  function sfx(type) {
    if (!state || !state.sfx) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const t = audioCtx.currentTime;
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.connect(g); g.connect(audioCtx.destination);
      if (type === 'click') {
        o.type = 'triangle'; o.frequency.setValueAtTime(540, t);
        g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
        o.start(t); o.stop(t + 0.09);
      } else if (type === 'chip') {
        o.type = 'square'; o.frequency.setValueAtTime(880, t);
        g.gain.setValueAtTime(0.028, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
        o.start(t); o.stop(t + 0.08);
      } else if (type === 'card') {
        o.type = 'triangle'; o.frequency.setValueAtTime(340, t);
        o.frequency.exponentialRampToValueAtTime(170, t + 0.09);
        g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
        o.start(t); o.stop(t + 0.12);
      } else if (type === 'win') {
        o.type = 'triangle'; o.frequency.setValueAtTime(523, t);
        g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
        o.start(t); o.stop(t + 0.36);
        const o2 = audioCtx.createOscillator(), g2 = audioCtx.createGain();
        o2.connect(g2); g2.connect(audioCtx.destination);
        o2.type = 'triangle'; o2.frequency.setValueAtTime(784, t + 0.12);
        g2.gain.setValueAtTime(0.001, t); g2.gain.setValueAtTime(0.06, t + 0.12); g2.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
        o2.start(t + 0.12); o2.stop(t + 0.52);
      }
    } catch (e) { /* ignore */ }
  }

  // ----------------------------------------------------------
  // 存档
  // ----------------------------------------------------------
  function freshState() {
    return {
      v: 2, playerId: 'nobunaga', money: 10000, recruited: ['nobunaga'],
      inside: [], outside: [], bartender: { chips: randChips() },
      handNo: 0, stats: { hands: 0, wins: 0 }, sfx: true
    };
  }

  function sanitizeState(s) {
    if (!s || s.v !== 2 || !CHARS[s.playerId] || s.playerId === BARTENDER_ID) return null;
    if (!Array.isArray(s.recruited)) return null;
    s.recruited = [...new Set(s.recruited.filter((id) => CHAR_IDS.includes(id) || id === s.playerId))];
    if (!s.recruited.includes(s.playerId)) s.recruited.unshift(s.playerId);
    s.money = Math.max(0, Math.floor(+s.money || 0));
    s.handNo = Math.max(0, Math.floor(+s.handNo || 0));
    s.stats = s.stats || { hands: 0, wins: 0 };
    s.sfx = s.sfx !== false;
    if (!s.bartender || typeof s.bartender.chips !== 'number') s.bartender = { chips: randChips() };
    s.bartender.chips = Math.max(0, Math.floor(s.bartender.chips));
    const used = new Set([s.playerId, ...s.recruited]);
    if (!Array.isArray(s.inside)) s.inside = [];
    s.inside = s.inside.filter((a) => a && CHAR_IDS.includes(a.id) && !used.has(a.id)).slice(0, 2)
      .map((a) => ({ id: a.id, chips: Math.max(0, Math.floor(+a.chips || randChips())) }));
    s.inside.forEach((a) => used.add(a.id));
    if (!Array.isArray(s.outside)) s.outside = [];
    s.outside = [...new Set(s.outside.filter((id) => CHAR_IDS.includes(id) && !used.has(id) && id !== s.playerId))].slice(0, 2);
    return s;
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      return sanitizeState(JSON.parse(raw));
    } catch (e) { return null; }
  }
  function save() {
    if (!state) return;
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  // ----------------------------------------------------------
  // 屏幕切换
  // ----------------------------------------------------------
  function showScreen(name) {
    currentScreen = name;
    ['roster', 'tavern', 'table'].forEach((k) => {
      $('#screen-' + k).classList.toggle('hidden', k !== name);
    });
  }

  // ----------------------------------------------------------
  // 提示条
  // ----------------------------------------------------------
  function showToast(charId, text, dur, extraHtml) {
    toastQueue.push({ charId, text, dur: dur || 2600, extraHtml: extraHtml || '' });
    if (!toastBusy) pumpToast();
  }
  function toastPlain(text, dur) {
    showToast(null, text, dur || 2200);
  }
  function pumpToast() {
    const item = toastQueue.shift();
    if (!item) { toastBusy = false; return; }
    toastBusy = true;
    const layer = $('#toastLayer');
    const c = item.charId ? CHARS[item.charId] : null;
    const el = document.createElement('div');
    el.className = 'toast' + (c ? '' : ' plain');
    el.innerHTML = c
      ? '<img src="' + c.img + '" alt=""><div class="t-body"><span class="t-name">' + c.name + '</span><span class="t-text">' + item.text + item.extraHtml + '</span></div>'
      : '<div class="t-text">' + item.text + '</div>';
    layer.appendChild(el);
    setTimeout(() => {
      el.classList.add('out');
      setTimeout(() => { el.remove(); pumpToast(); }, 330);
    }, item.dur);
  }

  // ----------------------------------------------------------
  // 弹窗
  // ----------------------------------------------------------
  function openModal(opts) {
    const c = CHARS[opts.charId];
    const layer = $('#modalLayer');
    const buttons = opts.buttons || [];
    layer.innerHTML =
      '<div class="modal-backdrop">' +
        '<div class="modal-panel ' + (opts.narrow ? 'narrow' : '') + '">' +
          '<div class="modal-portrait">' +
            '<img src="' + c.img + '" alt="' + c.name + '">' +
            '<div class="mp-plate"><span class="mp-name">' + c.name + '</span><span class="mp-title">' + c.title + '</span></div>' +
          '</div>' +
          '<div class="modal-body">' +
            '<div class="modal-kicker">' + (opts.kicker || '') + '</div>' +
            '<div class="modal-name">' + c.name + '</div>' +
            '<div class="modal-title">' + c.kana + ' · ' + c.title + '</div>' +
            '<div class="modal-text ' + (opts.smallText ? 'small' : '') + '">' + (opts.text || '') + '</div>' +
            (opts.extraHtml || '') +
            '<div class="modal-actions">' +
              buttons.map((b, i) => '<button class="m-btn ' + (b.cls || '') + '" data-btn="' + i + '">' + b.label + '</button>').join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    const panel = layer.querySelector('.modal-panel');
    buttons.forEach((b, i) => {
      const btn = panel.querySelector('[data-btn="' + i + '"]');
      if (btn) btn.onclick = () => { sfx('click'); if (b.onClick) b.onClick(); };
    });
  }
  function openRawModal(html) {
    $('#modalLayer').innerHTML = html;
    const closeBtn = $('#modalLayer').querySelector('[data-close]');
    if (closeBtn) closeBtn.onclick = () => { sfx('click'); closeModal(); };
  }
  function closeModal() { $('#modalLayer').innerHTML = ''; }

  function openBioModal(id) {
    const c = CHARS[id];
    openModal({
      charId: id, kicker: '人物生平', text: '',
      extraHtml: '<div class="modal-bio">' + BIOS[id] + '</div>',
      buttons: [{ label: '关闭', cls: 'gold', onClick: () => { closeModal(); } }]
    });
  }

  // ----------------------------------------------------------
  // 人物选择 / 麾下武将界面
  // ----------------------------------------------------------
  function openRoster(mode) {
    fromRosterOrigin = mode === 'fromTavern' ? 'tavern' : null;
    rosterPreviewId = state ? state.playerId : 'nobunaga';
    showScreen('roster');
    renderRoster(mode);
  }

  function renderRosterDetail(id) {
    const el = $('#rosterDetail');
    if (!el) return;
    const c = CHARS[id];
    if (!c) return;
    rosterPreviewId = id;
    const owned = state ? state.recruited.includes(id) : id === 'nobunaga';
    if (!owned) {
      el.innerHTML =
        '<div class="rd-portrait locked"><img src="' + c.img + '" alt=""></div>' +
        '<div class="rd-body">' +
          '<div class="rd-top"><span class="rd-name">' + c.name + '</span><span class="rd-title">' + c.kana + ' · ' + c.title + '</span></div>' +
          '<div class="rd-quote">「尚未招揽」</div>' +
          '<div class="rd-bio">此将仍在乱世牌桌之上。坐到他对面，赢光他的军资，待他落魄至酒馆外，便可邀其加入麾下，共图天下。</div>' +
          '<div class="rd-foot"><span>状态：未招揽</span><span>招揽后可选其出阵</span></div>' +
        '</div>';
      return;
    }
    const cur = state && state.playerId === id;
    el.innerHTML =
      '<div class="rd-portrait"><img src="' + c.img + '" alt=""></div>' +
      '<div class="rd-body">' +
        '<div class="rd-top"><span class="rd-name">' + c.name + '</span><span class="rd-title">' + c.kana + ' · ' + c.title + '</span></div>' +
        '<div class="rd-quote">「' + pickQuote(id, 'smalltalk') + '」</div>' +
        '<div class="rd-bio">' + (BIOS[id] || '') + '</div>' +
        '<div class="rd-foot"><span>状态：<b>' + (cur ? '出阵中' : '已招揽') + '</b></span><span>点击卡片可查看生平' + (state && !cur ? '或更换出阵武将' : '') + '</span></div>' +
      '</div>';
  }

  function renderRoster(mode) {
    const st = state || { playerId: null, money: 10000, recruited: ['nobunaga'] };
    $('#rosterOwned').textContent = st.recruited.length + ' / 16';
    $('#rosterMoney').textContent = fmt(st.money) + ' 贯';
    const fromTavern = mode === 'fromTavern';
    $('#rosterGrid').innerHTML = CHAR_IDS.map((id) => {
      const c = CHARS[id];
      const owned = st.recruited.includes(id);
      const cur = st.playerId === id;
      return '<div class="rcard ' + (owned ? 'owned' : 'locked') + (cur ? ' current' : '') + '" data-id="' + id + '">' +
        (cur ? '<span class="rc-tag">出阵中</span>' : '<span class="rc-tag">' + (owned ? '已招揽' : '未招揽') + '</span>') +
        '<img src="' + c.img + '" alt="' + c.name + '" draggable="false">' +
        '<span class="rc-name">' + c.name + '</span>' +
      '</div>';
    }).join('');
    $('#btnResume').classList.toggle('hidden', fromTavern || !state);
    $('#btnRosterBack').classList.toggle('hidden', !fromTavern);
    $('#rosterHeading').textContent = fromTavern ? '麾下武将' : '择将入席';
    $('#rosterTip').textContent = fromTavern
      ? '点选已招揽的武将，可查看生平或更换出阵之人'
      : '点选麾下武将，以其身份进入酒馆';
    const preview = (rosterPreviewId && CHARS[rosterPreviewId]) ? rosterPreviewId : (st.playerId || 'nobunaga');
    renderRosterDetail(preview);
  }

  function openRosterCharModal(id) {
    const owned = state ? state.recruited.includes(id) : id === 'nobunaga';
    if (!owned) {
      toastPlain('尚未招揽此武将。先在牌桌上赢尽他的军资，再邀其入伙吧。');
      return;
    }
    const c = CHARS[id];
    const current = state && state.playerId === id;
    const inTavern = fromRosterOrigin === 'tavern';
    if (!state) {
      openModal({
        charId: id, kicker: '出阵武将',
        text: '是否以<b style="color:#ffd777">' + c.name + '</b>的身份进入酒馆？',
        buttons: [
          { label: '确认进入', cls: 'gold', onClick: () => { closeModal(); startNewGame(id); } },
          { label: '查看生平', onClick: () => openBioModal(id) },
          { label: '取消', onClick: closeModal }
        ]
      });
      return;
    }
    const buttons = [];
    if (inTavern) {
      if (!current) buttons.push({ label: '更换为此武将', cls: 'gold', onClick: () => confirmSwitch(id) });
      buttons.push({ label: '查看生平', onClick: () => openBioModal(id) });
      buttons.push({ label: '关闭', onClick: closeModal });
    } else {
      if (!current) buttons.push({ label: '更换为此武将', cls: 'gold', onClick: () => confirmSwitch(id) });
      buttons.push({ label: current ? '进入酒馆' : '以此身份进入酒馆', cls: current ? 'gold' : '', onClick: () => { closeModal(); enterTavern(false); } });
      buttons.push({ label: '查看生平', onClick: () => openBioModal(id) });
    }
    openModal({
      charId: id, kicker: current ? '出阵中' : '麾下武将',
      text: '「' + pickQuote(id, 'smalltalk') + '」',
      buttons
    });
  }

  function confirmSwitch(id) {
    const c = CHARS[id];
    openModal({
      charId: id, kicker: '更换武将',
      text: '是否改以<b style="color:#ffd777">' + c.name + '</b>的身份入座？麾下武将与军资尽数保留。',
      buttons: [
        {
          label: '确认更换', cls: 'gold', onClick: () => {
            state.playerId = id;
            save();
            closeModal();
            fromRosterOrigin = null;
            enterTavern(true);
            showToast(id, '「' + pickQuote(id, 'smalltalk') + '」', 2800);
          }
        },
        { label: '取消', onClick: closeModal }
      ]
    });
  }

  function startNewGame(id) {
    state = freshState();
    state.playerId = id;
    fillTavern();
    save();
    fromRosterOrigin = null;
    enterTavern(true);
  }

  function enterTavern(first) {
    closeModal();
    showScreen('tavern');
    renderTavern();
    if (first) {
      showToast(BARTENDER_ID, '欢迎光临，客官里边请。今夜想与哪位武将过两手？', 3200);
    }
  }

  // ----------------------------------------------------------
  // 酒馆渲染
  // ----------------------------------------------------------
  function fillTavern() {
    const used = new Set([state.playerId, ...state.recruited, ...state.outside]);
    const pool = PLAYER_POOL.filter((id) => !used.has(id));
    shuffleArr(pool);
    const n = Math.min(2, pool.length);
    state.inside = pool.slice(0, n).map((id) => ({ id, chips: randChips() }));
    // 刷新酒馆时，酒保的钱袋也一并换新
    state.bartender = { chips: randChips() };
  }

  function shuffleArr(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function renderTavern() {
    if (!state) return;
    const c = CHARS[state.playerId];
    $('#hudPlayerImg').src = window.sgUrl ? window.sgUrl(c.img) : c.img;
    $('#hudPlayerName').textContent = c.name;
    $('#hudMoney').textContent = fmt(state.money);
    $('#hudRecruits').textContent = state.recruited.length;
    $('#bartenderImg').src = window.sgUrl ? window.sgUrl(CHARS[BARTENDER_ID].img) : CHARS[BARTENDER_ID].img;
    $('#bartenderChips').textContent = fmt(state.bartender.chips);
    $('#bartenderSlot').classList.toggle('broke', state.bartender.chips <= 0);

    for (let i = 0; i < 2; i++) {
      const el = $('#seatSlot' + i);
      const ai = state.inside[i];
      if (ai) {
        const ch = CHARS[ai.id];
        el.className = 'plaque seat-plaque seat-' + i;
        el.dataset.id = ai.id;
        el.innerHTML =
          '<div class="plaque-frame"><img src="' + ch.img + '" alt="' + ch.name + '" draggable="false"><div class="plaque-shine"></div></div>' +
          '<div class="plaque-plate"><span class="pp-name">' + ch.name + '</span><span class="pp-sub"><span class="coin">◉</span> <b>' + fmt(ai.chips) + '</b> 贯</span></div>';
      } else {
        el.className = 'plaque seat-plaque seat-' + i + ' seat-empty';
        el.dataset.id = '';
        el.innerHTML = '<div class="empty-stool"></div>';
      }
    }

    for (let i = 0; i < 2; i++) {
      const el = $('#outsideSlot' + i);
      const id = state.outside[i];
      if (id) {
        const ch = CHARS[id];
        el.className = 'plaque outside-plaque outside-' + i;
        el.dataset.id = id;
        el.innerHTML =
          '<span class="out-tag">落魄</span>' +
          '<div class="plaque-frame"><img src="' + ch.img + '" alt="' + ch.name + '" draggable="false"><div class="plaque-shine"></div></div>' +
          '<div class="plaque-plate"><span class="pp-name">' + ch.name + '</span><span class="pp-sub">可招揽</span></div>';
      } else {
        el.className = 'plaque outside-plaque outside-empty e' + i;
        el.dataset.id = '';
        el.innerHTML = '空席';
      }
    }
  }

  // ----------------------------------------------------------
  // 酒馆交互
  // ----------------------------------------------------------
  function openSeatModal(id) {
    const ai = state.inside.find((a) => a.id === id);
    if (!ai) return;
    const ch = CHARS[id];
    openModal({
      charId: id, kicker: '酒场之内 · 吧台席位',
      text: '「' + pickQuote(id, 'smalltalk') + '」' +
        '<div class="modal-text small" style="margin:8px 0 0;">身上尚有 <b style="color:#ffd777">' + fmt(ai.chips) + ' 贯</b> 军资。</div>',
      buttons: [
        { label: '入座对局', cls: 'gold', onClick: () => { closeModal(); startHand(); } },
        { label: '查看生平', onClick: () => openBioModal(id) },
        { label: '作罢', onClick: closeModal }
      ]
    });
  }

  function openBartenderModal() {
    openModal({
      charId: BARTENDER_ID, kicker: '酒场掌柜',
      text: '「' + pickQuote(BARTENDER_ID, 'smalltalk') + '」',
      buttons: [
        { label: '入座对局', cls: 'gold', onClick: () => { closeModal(); startHand(); } },
        { label: '请教牌规', onClick: openRulesModal },
        { label: '告辞', onClick: closeModal }
      ]
    });
  }

  function openRecruitModal(id) {
    openModal({
      charId: id, kicker: '酒馆之外 · 落魄武将',
      text: '「' + pickQuote(id, 'invite') + '」',
      buttons: [
        { label: '邀请加入', cls: 'gold', onClick: () => recruitStepPlayer(id) },
        { label: '暂不招揽', onClick: () => declineRecruit(id) },
        { label: '查看生平', onClick: () => openBioModal(id) }
      ]
    });
  }

  function recruitStepPlayer(id) {
    openModal({
      charId: state.playerId, kicker: '你的回应',
      text: '「不知阁下是否有意与我共谋天下？」',
      buttons: [
        {
          label: '诚心相邀', cls: 'gold', onClick: () => {
            openModal({
              charId: id, kicker: '武将回应',
              text: '「' + pickQuote(id, 'join') + '」',
              buttons: [
                { label: '收入麾下', cls: 'gold', onClick: () => finishRecruit(id) }
              ]
            });
          }
        },
        { label: '再想想', onClick: () => openRecruitModal(id) }
      ]
    });
  }

  function declineRecruit(id) {
    openModal({
      charId: state.playerId, kicker: '你的回应',
      text: '「哈哈哈哈，下次再过招。」',
      buttons: [{ label: '返回', cls: 'gold', onClick: closeModal }]
    });
  }

  function finishRecruit(id) {
    closeModal();
    if (state.recruited.includes(id)) return;
    state.recruited.push(id);
    state.outside = state.outside.filter((x) => x !== id);
    save();
    renderTavern();
    sfx('win');
    showToast(id, '「' + pickQuote(id, 'join') + '」 已归入麾下，可在「更换武将」中选其出阵。', 3600);
  }

  // ----------------------------------------------------------
  // 设置 / 规则
  // ----------------------------------------------------------
  function openSettings() {
    const layer = $('#modalLayer');
    layer.innerHTML =
      '<div class="modal-backdrop">' +
        '<div class="modal-panel settings-panel">' +
          '<div class="settings-head"><h3>游 戏 设 置</h3><button class="m-btn small" data-act="close">关闭</button></div>' +
          '<div class="set-grid">' +
            '<button class="set-item" data-act="refresh"><b>刷新酒馆</b><span>重新随机生成酒馆内的武将与酒保的军资；已招揽武将与阁下军资不变</span></button>' +
            '<button class="set-item" data-act="grant"><b>增加金钱 +10000</b><span>商队送来新的军资，只增加玩家资金，不影响 AI</span></button>' +
            '<button class="set-item" data-act="roster"><b>已招揽武将（' + state.recruited.length + ' / 16）</b><span>查看麾下武将，更换出阵之人</span></button>' +
            '<button class="set-item" data-act="rules"><b>玩法说明</b><span>五张牌梭哈规则与牌型大小</span></button>' +
            '<button class="set-item" data-act="sfx"><b>音效：' + (state.sfx ? '开' : '关') + '</b><span>点击切换牌桌音效</span></button>' +
            '<button class="set-item danger" data-act="reset"><b>重置存档</b><span>清空金钱、麾下武将与酒馆进度，重新开始</span></button>' +
          '</div>' +
        '</div>' +
      '</div>';
    const panel = layer.querySelector('.settings-panel');
    panel.addEventListener('click', (e) => {
      const act = e.target.closest('[data-act]');
      if (!act) return;
      sfx('click');
      const a = act.dataset.act;
      if (a === 'close') closeModal();
      else if (a === 'refresh') { closeModal(); doRefresh(); }
      else if (a === 'grant') { closeModal(); addMoney(10000); }
      else if (a === 'roster') { closeModal(); openRoster('fromTavern'); }
      else if (a === 'rules') { openRulesModal(); }
      else if (a === 'sfx') { state.sfx = !state.sfx; save(); openSettings(); if (state.sfx) sfx('click'); }
      else if (a === 'reset') { confirmReset(); }
    });
  }

  function confirmReset() {
    openModal({
      charId: state.playerId, kicker: '重置存档',
      text: '确定要重置存档吗？麾下武将、军资与酒馆进度都将清空，且无法恢复。',
      buttons: [
        {
          label: '确认重置', cls: 'danger', onClick: () => {
            try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
            state = null;
            fromRosterOrigin = null;
            closeModal();
            $('#toastLayer').innerHTML = ''; toastQueue.length = 0; toastBusy = false;
            openRoster('home');
          }
        },
        { label: '取消', cls: 'gold', onClick: closeModal }
      ]
    });
  }

  function doRefresh() {
    fillTavern();
    save();
    renderTavern();
    showToast(state.playerId, '酒馆中似乎又来了几位新面孔，酒保的钱袋也换了新的。', 2600);
    state.inside.forEach((ai, k) => {
      setTimeout(() => showToast(ai.id, '「' + pickQuote(ai.id, 'smalltalk') + '」', 2300), 600 + k * 400);
    });
  }

  function addMoney(amt) {
    state.money += amt;
    save();
    renderTavern();
    showToast(state.playerId, '商队送来了新的军资！', 2800, ' <b>+' + fmt(amt) + ' 贯</b>');
    sfx('win');
  }

  function openRulesModal() {
    const layer = $('#modalLayer');
    layer.innerHTML =
      '<div class="modal-backdrop">' +
        '<div class="modal-panel" style="width:780px;display:block;">' +
          '<div class="settings-head"><h3>玩 法 说 明</h3><button class="m-btn small" id="rulesClose">知道了</button></div>' +
          '<div class="rules-body">' +
            '<h4>五张牌梭哈（Five-Card Stud）</h4>' +
            '<p>牌局由玩家、酒保与吧台内的武将共同进行，每人先缴 <b>100 贯</b> 底注。每人共发五张牌：一张底牌（暗）与四张明牌，依次发牌、依次下注，共四轮下注，最后摊牌比牌型大小。不使用大小王，全部牌由随机洗牌发出。</p>' +
            '<p>每轮由明牌最大者先说话；无人下注时可过牌或下注，有人下注后须跟注、加注或弃牌。每次下注 / 加注可选 <b>100、200、500、1000 贯</b>，每轮最多加注四次。军资不足时自动全押（All-in），并按各人实际投入划分主池与边池结算。</p>' +
            '<h4>牌型大小（由大到小）</h4>' +
            '<div class="rank-chips"><span>皇家同花顺</span><span>同花顺</span><span>四条</span><span>满堂红</span><span>同花</span><span>顺子</span><span>三条</span><span>两对</span><span>一对</span><span>高牌</span></div>' +
            '<p style="margin-top:6px;">同牌型比较具体牌面大小；A 可作最大牌，也可与 2、3、4、5 组成最小顺子。牌型完全相同则平分底池，余数筹码归庄家左手边第一位胜者。</p>' +
            '<h4>酒场规矩</h4>' +
            '<ul>' +
              '<li>武将军资输光后会离开牌桌，坐到酒馆外，可点击招揽加入你的势力。</li>' +
              '<li>每位武将只能招揽一次；招揽后可更换出阵武将，以他的身份继续牌局。</li>' +
              '<li>右上角「设置」可刷新酒馆武将、领取军资 +10000、查看麾下武将。</li>' +
              '<li>牌局进度自动存档；酒保若输光，需刷新酒馆后才会重新坐庄。</li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
      '</div>';
    $('#rulesClose').onclick = () => { sfx('click'); closeModal(); };
  }

  // ----------------------------------------------------------
  // 牌局
  // ----------------------------------------------------------
  function canStartHand() {
    if (handRunning) return false;
    if (state.money <= 0) { promptNoMoney(); return false; }
    const opp = state.inside.filter((a) => a.chips > 0).length + (state.bartender.chips > 0 ? 1 : 0);
    if (opp === 0) {
      toastPlain('酒桌之上已无对手，去设置中刷新酒馆吧。');
      return false;
    }
    return true;
  }

  function promptNoMoney() {
    openModal({
      charId: state.playerId, kicker: '军资已尽',
      text: '囊中已无贯钱，难以入座。是否请商队送来军资？',
      buttons: [
        { label: '领取军资 +10000', cls: 'gold', onClick: () => { closeModal(); addMoney(10000); } },
        { label: '暂不上桌', onClick: closeModal }
      ]
    });
  }

  async function startHand() {
    if (!canStartHand()) return;
    $('#toastLayer').innerHTML = '';
    const parts = [];
    if (state.bartender.chips > 0) {
      parts.push({ key: 'bartender', charId: BARTENDER_ID, name: CHARS[BARTENDER_ID].name, chips: state.bartender.chips, isBartender: true });
    }
    state.inside.forEach((ai, i) => {
      if (ai.chips > 0) parts.push({ key: 'ai' + i, charId: ai.id, name: CHARS[ai.id].name, chips: ai.chips });
    });
    parts.push({ key: 'human', charId: state.playerId, name: CHARS[state.playerId].name, chips: state.money, isHuman: true });

    const dealerIdx = state.handNo % parts.length;
    game = new StudGame(parts, dealerIdx, { ante: ANTE, maxRaises: MAX_RAISES });
    bubbles = {};
    logs = [];
    handRunning = true;
    selectedChip = [100, 200, 500, 1000].includes(selectedChip) ? selectedChip : 200;

    closeResult();
    showScreen('table');
    $('#handNoLabel').textContent = state.handNo + 1;
    buildTableRows();
    $('#logBox').innerHTML = '';
    $('#potValue').textContent = '0';
    updateHandHint();

    game.startHand();
    renderTable();
    sfx('card');
    const dealer = game.players[game.dealerIdx];
    addLog('—— 第 ' + (state.handNo + 1) + ' 局开始，庄家：' + dealer.name + ' ——');

    await sleep(600);
    const dealLine = pickQuote(dealer.charId, 'deal');
    bubbles[dealer.idx] = { text: dealLine };
    addLog(dealer.name + '：' + dealLine);
    renderTable();
    await sleep(650);
    await runHandLoop();
  }

  function buildTableRows() {
    const rows = $('#tableRows');
    rows.innerHTML = '';
    game.players.forEach((p, i) => {
      const c = CHARS[p.charId];
      const row = document.createElement('div');
      row.className = 'p-row' + (p.isHuman ? ' human' : '');
      row.dataset.idx = i;
      row.style.animationDelay = (i * 70) + 'ms';
      row.innerHTML =
        '<div class="p-avatar"><img src="' + c.img + '" alt="' + p.name + '"></div>' +
        '<div class="p-meta">' +
          '<div class="p-name">' + p.name + (p.isHuman ? ' <span style="font-size:13.5px;color:#e2b354;">（你）</span>' : '') + '</div>' +
          '<div class="p-chips">◉ <b class="p-chips-val">' + fmt(p.chips) + '</b><small>贯</small></div>' +
          '<div class="p-status">准备</div>' +
        '</div>' +
        '<div class="p-cards"></div>' +
        '<div class="p-bet zero">本注<b>0</b></div>' +
        '<div class="p-bubble"><span class="bub-name"></span><span class="bub-text"></span></div>';
      rows.appendChild(row);
    });
  }

  function addLog(text) {
    logs.push(text);
    if (logs.length > 3) logs.shift();
    $('#logBox').innerHTML = logs.map((l) => '<div>' + l + '</div>').join('');
  }

  function renderCards(container, p, idx) {
    const existing = Array.from(container.children);
    p.cards.forEach((card, i) => {
      const showFace = !card.hidden || !!p.isHuman;
      const key = card.r + card.s + (showFace ? 'u' : 'h');
      let el = existing[i];
      if (!el || el.dataset.key !== key) {
        const newEl = document.createElement('div');
        newEl.dataset.key = key;
        if (!showFace) {
          newEl.className = 'card back' + (el ? '' : ' dealt');
        } else {
          const suit = SUIT_MAP[card.s];
          newEl.className = 'card ' + suit.color + (el ? ' reveal' : ' dealt');
          newEl.innerHTML =
            '<div class="corner tl"><span class="r">' + RANK_LABEL[card.r] + '</span><span class="s">' + suit.sym + '</span></div>' +
            '<div class="pip">' + suit.sym + '</div>' +
            '<div class="corner br"><span class="r">' + RANK_LABEL[card.r] + '</span><span class="s">' + suit.sym + '</span></div>';
        }
        if (!el) newEl.style.animationDelay = (i * 55 + idx * 30) + 'ms';
        if (el) container.replaceChild(newEl, el); else container.appendChild(newEl);
        existing[i] = newEl;
      }
    });
    while (container.children.length > p.cards.length) container.removeChild(container.lastElementChild);
  }

  function renderTable(res) {
    if (!game) return;
    if (res) {
      const totalPot = res.type === 'foldWin' ? res.pot : res.potResults.reduce((a, p) => a + p.amount, 0);
      $('#potValue').textContent = fmt(totalPot);
    } else {
      $('#potValue').textContent = fmt(game.pot);
    }
    game.players.forEach((p, i) => {
      const row = $('.p-row[data-idx="' + i + '"]');
      if (!row) return;
      row.classList.toggle('folded', p.folded);
      row.classList.toggle('active', game.stage === 'betting' && game.actorIdx === i && !p.folded);
      row.querySelector('.p-chips-val').textContent = fmt(p.chips);

      let st = '等待', cls = '';
      if (p.folded) { st = '弃牌'; cls = 'st-fold'; }
      else if (game.stage === 'betting' && game.actorIdx === i) { st = p.isHuman ? '你的回合' : '思考中…'; cls = 'st-think'; }
      else if (p.allIn) { st = '全押'; cls = 'st-allin'; }
      else if (p.lastAction) {
        const la = p.lastAction;
        if (la.type === 'call') { st = la.allIn ? '全押' : '跟注'; cls = la.allIn ? 'st-allin' : 'st-call'; }
        else if (la.type === 'bet') { st = la.allIn ? '全押' : '下注 ' + fmt(la.amount); cls = la.allIn ? 'st-allin' : 'st-bet'; }
        else if (la.type === 'raise') { st = la.allIn ? '全押' : '加注 ' + fmt(la.amount); cls = la.allIn ? 'st-allin' : 'st-raise'; }
        else if (la.type === 'allin') { st = '全押'; cls = 'st-allin'; }
        else if (la.type === 'check') { st = '过牌'; }
        else if (la.type === 'fold') { st = '弃牌'; cls = 'st-fold'; }
      }
      if (res) {
        if (res.type === 'foldWin') {
          if (res.winners.includes(i)) { st = '获胜'; cls = 'st-win'; }
        } else if (!p.folded && res.handNames && res.handNames[i]) {
          st = res.handNames[i];
          cls = res.payouts[i] > 0 ? 'st-win' : 'st-hand';
        }
      }
      const stEl = row.querySelector('.p-status');
      stEl.textContent = st;
      stEl.className = 'p-status ' + cls;

      renderCards(row.querySelector('.p-cards'), p, i);

      const betEl = row.querySelector('.p-bet');
      betEl.querySelector('b').textContent = fmt(p.betRound);
      betEl.classList.toggle('zero', p.betRound === 0);

      const bEl = row.querySelector('.p-bubble');
      const b = bubbles[i];
      if (b) {
        bEl.classList.add('show');
        bEl.querySelector('.bub-name').textContent = p.name + '：';
        bEl.querySelector('.bub-text').textContent = b.text;
      } else {
        bEl.classList.remove('show');
      }
    });
    updateHandHint();
    updateHintAndButtons();
    if (game.dealerIdx != null && game.players[game.dealerIdx]) {
      $('#dealerLabel').textContent = game.players[game.dealerIdx].name;
    }
  }

  function updateHandHint() {
    if (!game) return;
    const human = game.players.find((p) => p.isHuman);
    if (!human) return;
    const cards = human.cards;
    if (!cards.length) { $('#handHint').textContent = '—'; return; }
    const ev = evaluate(cards.map((c) => ({ r: c.r, s: c.s })));
    if (cards.length === 5) {
      $('#handHint').textContent = ev.name + ' · ' + cards.map(cardLabel).join(' ');
    } else {
      $('#handHint').textContent = (ev.cat === 0 ? '散牌' : ev.name) + ' · ' + cards.length + ' 张';
    }
  }

  function updateHintAndButtons() {
    const hintEl = $('#roundHint');
    const btnIds = ['#btnFold', '#btnCall', '#btnRaise', '#btnAllin'];
    btnIds.forEach((s) => { $(s).disabled = true; });
    $$('.chip-btn').forEach((b) => b.classList.toggle('active', +b.dataset.amt === selectedChip));
    if (!game) { hintEl.textContent = '等待开局…'; return; }
    const human = game.players.find((p) => p.isHuman);
    if (!human) return;

    if (game.stage === 'finished') {
      hintEl.textContent = '本局结束';
      hintEl.classList.remove('warn');
      return;
    }
    if (game.stage === 'betweenStreets') {
      hintEl.textContent = '发牌中…';
      hintEl.classList.remove('warn');
      return;
    }
    if (game.stage !== 'betting') {
      hintEl.textContent = '';
      return;
    }
    const actor = game.currentActor();
    const myTurn = actor && actor.isHuman && !!humanResolver;
    if (myTurn) {
      let t = '轮到你行动';
      const capped = game.raises >= game.maxRaises;
      if (capped) t += '（本轮加注已达上限，可跟注或弃牌）';
      hintEl.textContent = t;
      hintEl.classList.toggle('warn', capped);
    } else if (actor) {
      hintEl.textContent = actor.isHuman ? '即将轮到你行动…' : ('等待 ' + actor.name + ' 行动…');
      hintEl.classList.remove('warn');
    }
    if (!myTurn) return;

    const rawCall = Math.max(0, game.currentBet - human.betRound);
    const callAmt = Math.min(rawCall, human.chips);
    $('#btnFold').disabled = false;
    $('#btnAllin').disabled = human.chips <= 0;
    $('#btnCall').disabled = false;
    $('#btnCall').textContent = rawCall <= 0
      ? '过 牌'
      : (callAmt >= human.chips ? '全押 ' + fmt(callAmt) : '跟注 ' + fmt(callAmt));
    const othersCanAct = game.canActPlayers().filter((q) => q !== human).length > 0;
    const canRaise = game.raises < game.maxRaises && othersCanAct && human.chips > rawCall;
    $('#btnRaise').disabled = !canRaise;
    $('#btnRaise').textContent = (game.currentBet === 0 ? '下注 ' : '加注 ') + fmt(selectedChip);
  }

  function describeAction(p, la) {
    const cid = p.charId;
    if (!la) return { quote: '', log: '', sfx: 'chip' };
    if (la.type === 'fold') return { quote: pickQuote(cid, 'fold'), log: '弃牌', sfx: 'click' };
    if (la.type === 'check') return { quote: pickQuote(cid, 'check') || '过牌。', log: '过牌', sfx: 'click' };
    if (la.type === 'call') {
      if (la.allIn) return { quote: pickQuote(cid, 'allin'), log: '全押跟注 ' + fmt(la.amount) + ' 贯', sfx: 'chip' };
      return { quote: pickQuote(cid, 'call'), log: '跟注 ' + fmt(la.amount) + ' 贯', sfx: 'chip' };
    }
    if (la.type === 'bet') {
      if (la.allIn) return { quote: pickQuote(cid, 'allin'), log: '全押 ' + fmt(la.paid) + ' 贯', sfx: 'chip' };
      return { quote: pickQuote(cid, 'raise'), log: '下注 ' + fmt(la.amount) + ' 贯', sfx: 'chip' };
    }
    if (la.type === 'raise') {
      if (la.allIn) return { quote: pickQuote(cid, 'allin'), log: '全押加注至 ' + fmt(la.newBet) + ' 贯', sfx: 'chip' };
      return { quote: pickQuote(cid, 'raise'), log: '加注 ' + fmt(la.amount) + ' 贯（本注 ' + fmt(la.newBet) + ' 贯）', sfx: 'chip' };
    }
    if (la.type === 'allin') {
      return { quote: pickQuote(cid, 'allin'), log: '全押 ' + fmt(la.amount) + ' 贯', sfx: 'chip' };
    }
    return { quote: '', log: '', sfx: 'chip' };
  }

  function applyAndShow(p, action) {
    game.act(p, action);
    const info = describeAction(p, p.lastAction);
    bubbles[p.idx] = { text: info.quote };
    addLog(p.name + ' ' + info.log);
    sfx(info.sfx);
    renderTable();
  }

  async function takeTurn(p) {
    if (p.isHuman) {
      let resolveFn;
      const pr = new Promise((r) => { resolveFn = r; });
      humanResolver = resolveFn;
      renderTable();
      const action = await pr;
      humanResolver = null;
      if (!game) return;
      applyAndShow(p, action);
      await sleep(320);
    } else {
      renderTable();
      await sleep(540 + Math.random() * 480);
      if (!game) return;
      const oppUps = game.players.filter((q) => q !== p && !q.folded).map((q) => game.upCards(q));
      const act = decideAI({
        own: p.cards, oppUps,
        currentBet: game.currentBet, betRound: p.betRound, pot: game.pot,
        chips: p.chips, raises: game.raises, maxRaises: game.maxRaises, round: game.street,
        persona: CHARS[p.charId].persona,
        canOthersAct: game.canActPlayers().filter((q) => q !== p).length > 0
      });
      applyAndShow(p, act);
      await sleep(460);
    }
  }

  async function runHandLoop() {
    try {
      while (true) {
        while (game && game.stage === 'betting') {
          const p = game.currentActor();
          if (!p) break;
          await takeTurn(p);
        }
        if (game && game.stage === 'betweenStreets') {
          await sleep(380);
          game.dealNextStreet();
          bubbles = {};
          addLog('—— 发下明牌（第 ' + (game.street + 1) + ' 轮） ——');
          sfx('card');
          renderTable();
          await sleep(460);
          continue;
        }
        break;
      }
    } catch (err) {
      console.error(err);
      handRunning = false;
      return;
    }
    if (!game) { handRunning = false; return; }
    let res;
    if (game.stage === 'foldWin') res = game.settleFoldWin();
    else if (game.stage === 'showdown') res = game.showdown();
    else { console.warn('unexpected stage', game.stage); handRunning = false; return; }

    renderTable(res);
    await sleep(850);
    await finishHand(res);
  }

  async function finishHand(res) {
    // 1. 同步各人的资金
    res.results.forEach((r) => {
      if (r.key === 'bartender') state.bartender.chips = Math.max(0, r.finalChips);
      else if (r.key.indexOf('ai') === 0) {
        const i = +r.key.slice(2);
        if (state.inside[i]) state.inside[i].chips = Math.max(0, r.finalChips);
      } else if (r.key === 'human') {
        state.money = Math.max(0, r.finalChips);
      }
    });

    // 2. 破产武将移至酒馆外
    const busts = [];
    const stillInside = [];
    let bartenderBust = false;
    state.inside.forEach((ai) => {
      if (ai.chips > 0) stillInside.push(ai);
      else {
        const line = pickQuote(ai.id, 'bust');
        if (state.outside.length < 2) {
          state.outside.push(ai.id);
          busts.push({ id: ai.id, line, moved: true });
        } else {
          busts.push({ id: ai.id, line, moved: false });
        }
      }
    });
    state.inside = stillInside;
    if (state.bartender.chips <= 0) bartenderBust = true;

    state.handNo++;
    state.stats.hands++;
    const humanRes = res.results.find((r) => r.key === 'human');
    if (humanRes && humanRes.delta > 0) state.stats.wins++;
    save();
    handRunning = false;

    // 3. 胜败台词
    game.players.forEach((p, i) => {
      if (res.type === 'foldWin') {
        if (res.winners.includes(i)) bubbles[i] = { text: pickQuote(p.charId, 'win') };
        else if (!p.folded) bubbles[i] = { text: pickQuote(p.charId, 'lose') };
      } else {
        if (p.folded) return;
        if (res.payouts[i] > 0) bubbles[i] = { text: pickQuote(p.charId, 'win') };
        else bubbles[i] = { text: pickQuote(p.charId, 'lose') };
      }
    });
    renderTable(res);
    await sleep(650);
    showResultOverlay(res, busts, bartenderBust);
  }

  function showResultOverlay(res, busts, bartenderBust) {
    const layer = $('#resultLayer');
    let mainWinners, handName;
    if (res.type === 'foldWin') {
      mainWinners = res.winners;
      handName = '不战而胜';
    } else {
      mainWinners = res.potResults[0] ? res.potResults[0].winners : [];
      handName = res.handNames[mainWinners[0]] || '';
    }
    const winner = game.players[mainWinners[0]];
    if (!winner) { handRunning = false; return; }
    const winnerNames = mainWinners.map((i) => game.players[i].name).join('、');
    const totalPot = res.type === 'foldWin' ? res.pot : res.potResults.reduce((a, p) => a + p.amount, 0);
    const multiPot = res.type === 'showdown' && res.potResults.length > 1;

    const rows = game.players.map((p, i) => {
      const r = res.results.find((x) => x.idx === i);
      const isWinner = res.type === 'foldWin' ? res.winners.includes(i) : res.payouts[i] > 0;
      let handTxt;
      if (res.type === 'foldWin') handTxt = isWinner ? '<b>不战而胜</b>' : '弃牌';
      else if (p.folded) handTxt = '弃牌';
      else handTxt = res.handNames && res.handNames[i] ? '<b>' + res.handNames[i] + '</b>' : '—';
      const dSign = r.delta > 0 ? '+' : '';
      const dCls = r.delta > 0 ? 'plus' : (r.delta < 0 ? 'minus' : 'zero');
      return '<div class="rl-row ' + (isWinner ? 'winner' : '') + '">' +
        '<span class="rl-name">' + p.name + (p.isHuman ? '（你）' : '') + '</span>' +
        '<span class="rl-hand">' + handTxt + '</span>' +
        '<span class="rl-delta ' + dCls + '">' + dSign + fmt(r.delta) + '</span>' +
      '</div>';
    }).join('');

    let bustHtml = '';
    busts.forEach((b) => {
      const c = CHARS[b.id];
      bustHtml += '<div class="bust-note"><img src="' + c.img + '" alt=""><span><b>' + c.name + '</b>「' + b.line + '」' +
        (b.moved ? '已黯然移往酒馆外。' : '酒馆外已无空席，只得先行离去。') + '</span></div>';
    });
    if (bartenderBust) {
      const c = CHARS[BARTENDER_ID];
      bustHtml += '<div class="bust-note"><img src="' + c.img + '" alt=""><span><b>' + c.name + '</b>「' + pickQuote(BARTENDER_ID, 'bust') +
        '」囊中已空，今日只能为诸位斟酒了。</span></div>';
    }

    const humanRes = res.results.find((r) => r.key === 'human');
    const broke = humanRes && humanRes.finalChips <= 0;

    layer.innerHTML =
      '<div class="result-card">' +
        '<div class="result-head">第 ' + state.handNo + ' 局 · 结 算</div>' +
        '<div class="result-winner">' +
          '<img src="' + CHARS[winner.charId].img + '" alt="">' +
          '<div class="rw-info">' +
            '<h3>' + (mainWinners.length > 1 ? winnerNames + ' 平分底池' : winnerNames + ' 胜') + '</h3>' +
            '<div class="rw-sub">牌型：<b>' + handName + '</b>' + (multiPot ? ' · 含边池结算' : '') + '</div>' +
          '</div>' +
          '<div class="rw-pot"><span>底 池</span><b>' + fmt(totalPot) + '</b></div>' +
        '</div>' +
        '<div class="result-list">' + rows + '</div>' +
        (bustHtml ? '<div class="result-busts">' + bustHtml + '</div>' : '') +
        (broke ? '<div class="result-note">军资已尽，难以再战。可领取商队送来的军资 +10000 贯，再整旗鼓。</div>' : '') +
        '<div class="result-actions">' +
          '<button class="btn-gold" id="btnNextHand">' + (broke ? '领取军资 +10000' : '再开一局') + '</button>' +
          '<button class="btn-ghost" id="btnBackTavern">返回酒馆</button>' +
        '</div>' +
      '</div>';
    layer.classList.remove('hidden');

    $('#btnNextHand').onclick = () => {
      sfx('click');
      closeResult();
      if (broke) {
        addMoney(10000);
        startHand();
      } else {
        nextHandOrLeave();
      }
    };
    $('#btnBackTavern').onclick = () => { sfx('click'); exitTable(); };
  }

  function closeResult() {
    const layer = $('#resultLayer');
    if (layer) { layer.classList.add('hidden'); layer.innerHTML = ''; }
  }

  function nextHandOrLeave() {
    const opp = state.inside.filter((a) => a.chips > 0).length + (state.bartender.chips > 0 ? 1 : 0);
    if (opp === 0) {
      toastPlain('酒桌之上已无对手，且回酒馆另行招人。');
      exitTable();
      return;
    }
    startHand();
  }

  function exitTable() {
    handRunning = false;
    humanResolver = null;
    game = null;
    closeResult();
    closeModal();
    showScreen('tavern');
    renderTavern();
  }

  // ----------------------------------------------------------
  // 人类玩家操作
  // ----------------------------------------------------------
  function submitHuman(type) {
    if (!humanResolver || !game) return;
    const p = game.currentActor();
    if (!p || !p.isHuman) return;
    const rawCall = Math.max(0, game.currentBet - p.betRound);
    let action;
    if (type === 'fold') action = { type: 'fold' };
    else if (type === 'call') action = rawCall <= 0 ? { type: 'check' } : { type: 'call' };
    else if (type === 'raise') action = { type: game.currentBet === 0 ? 'bet' : 'raise', amount: selectedChip };
    else if (type === 'allin') action = { type: 'allin' };
    else return;
    const resolve = humanResolver;
    humanResolver = null;
    $('#btnFold').disabled = true;
    $('#btnCall').disabled = true;
    $('#btnRaise').disabled = true;
    $('#btnAllin').disabled = true;
    sfx('click');
    resolve(action);
  }

  // ----------------------------------------------------------
  // 事件绑定
  // ----------------------------------------------------------
  function bindEvents() {
    // 人物选择
    $('#rosterGrid').addEventListener('mouseover', (e) => {
      const card = e.target.closest('.rcard');
      if (card && card.dataset.id !== rosterPreviewId) renderRosterDetail(card.dataset.id);
    });
    $('#rosterGrid').addEventListener('click', (e) => {
      const card = e.target.closest('.rcard');
      if (!card) return;
      sfx('click');
      openRosterCharModal(card.dataset.id);
    });
    $('#btnResume').addEventListener('click', () => { sfx('click'); enterTavern(false); });
    $('#btnRosterBack').addEventListener('click', () => { sfx('click'); fromRosterOrigin = null; enterTavern(false); });

    // 酒馆
    $('#playerBadge').addEventListener('click', () => { sfx('click'); openRoster('fromTavern'); });
    $('#btnSettings').addEventListener('click', () => { sfx('click'); openSettings(); });
    $('#btnRules').addEventListener('click', () => { sfx('click'); openRulesModal(); });
    $('#btnJoinTable').addEventListener('click', () => { sfx('click'); startHand(); });
    $('#bartenderSlot').addEventListener('click', () => { sfx('click'); openBartenderModal(); });
    ['0', '1'].forEach((i) => {
      $('#seatSlot' + i).addEventListener('click', (e) => {
        const el = e.currentTarget;
        if (!el.dataset.id) return;
        sfx('click');
        openSeatModal(el.dataset.id);
      });
      $('#outsideSlot' + i).addEventListener('click', (e) => {
        const el = e.currentTarget;
        if (!el.dataset.id) return;
        sfx('click');
        openRecruitModal(el.dataset.id);
      });
    });

    // 牌桌
    $('#btnFold').addEventListener('click', () => submitHuman('fold'));
    $('#btnCall').addEventListener('click', () => submitHuman('call'));
    $('#btnRaise').addEventListener('click', () => submitHuman('raise'));
    $('#btnAllin').addEventListener('click', () => submitHuman('allin'));
    $$('.chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedChip = +btn.dataset.amt;
        sfx('click');
        updateHintAndButtons();
        addLog('已选择加注额：' + fmt(selectedChip) + ' 贯');
      });
    });
    $('#btnTableRules').addEventListener('click', () => { sfx('click'); openRulesModal(); });
    $('#btnLeaveTable').addEventListener('click', () => {
      sfx('click');
      if (handRunning) { toastPlain('牌局进行中，且待本局终了。'); return; }
      exitTable();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  // ----------------------------------------------------------
  // 启动
  // ----------------------------------------------------------
  function boot() {
    fitStage();
    window.addEventListener('resize', fitStage);
    bindEvents();
    state = loadSave();
    if (state) {
      showScreen('tavern');
      renderTavern();
      handRunning = false;
    } else {
      openRoster('home');
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
