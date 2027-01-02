'use strict';

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, 'public');
const DATA_DIR = path.join(ROOT, 'data');
const DATA_FILE = path.join(DATA_DIR, 'db.json');
const UPLOAD_DIR = path.join(PUBLIC_DIR, 'uploads');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const PINNED_CONTENT = [
  '非常喜欢玩三国志和信长之野望系列。其中 FC《三国志II 霸王的大陆》是童年经典，恰逢看到有大神 @拉面家里做 用 HD-2D 风格重制了霸王的大陆，玩了以后非常惊喜又找回童年通宵战斗的快乐。',
  '',
  '站在@拉面家里做 开源的肩膀上自制了日本战国系列。纯粹自娱自乐不喜勿喷。',
  '',
  '- 自制1560年桶狭间奇袭起的两百多位日本战国人物。',
  '- 知名日本战国人物增加手绘头像，其余武将使用信长之野望 9 的头像。',
  '- 增加开局可选势力至 16 家。',
  '- 在大神开源文件的基础上将地图从中国大陆改到日本。自制日本地图，增加三十座日本城市。',
  '- 增加军属性铁炮兵“铁”，增加铁炮兵，威力更强但是需要间隔装弹且近身威力大减。',
  '- 增加符合日本战国风格的战场计略。',
  '- 增加十多位知名武将专属战斗技能，如织田信长“三段击”、武田信玄“风林火山”、上杉谦信“军神”等。',
  '- 增加知名历史事件如“桶狭间之战”、“永禄之变”等，提高代入感。',
  '- 主要玩法以原版为基准。',
  '- 持续优化测试中，欢迎反馈bug。',
  '',
  '再次感谢 @拉面家里做 / tyrion @小红书',
  '',
  '声明：本作为爱好者非商业二创，与原作及其版权方无关；立绘由 AI 生成；如有侵权请联系删除。'
].join('\n');

// 发布站统一条目：游戏开发与工具开发下的所有条目，进入各自的日志页
const DEFAULT_ENTRIES = [
  {
    id: 'sengoku',
    group: 'game',
    menuTitle: '日本战国霸王的大陆',
    title: '日本战国版霸王的大陆',
    date: '2026-12-06',
    badge: '✅',
    status: 'done',
    mediaType: 'video',
    image: '',
    videoBvid: 'BV1Any3zeETL',
    videoUrl: 'https://www.bilibili.com/video/BV1Any3zeETL/?spm_id_from=333.1387.list.card_archive.click&vd_source=4f1f6a317450dd014fab48bb0e08a528',
    playUrl: '',
    content: '',
    showSupport: true,
    showDownload: true,
    coffeeText: '☕ 游戏是业余时间做的爱好者作品，免费发布。如果让你找回当年的快乐，欢迎请我喝杯咖啡。你们的支持是我制作的动力！',
    qrcode: '/assets/qrcode.jpg',
    downloadTitle: 'Windows/Mac、安卓安装包',
    downloadUrl: 'https://pan.baidu.com/s/1Wz2ZhcC4irQpwxinp3vzaw?pwd=4baw',
    downloadCode: '4baw'
  },
  {
    id: 'sengoku2',
    group: 'game',
    menuTitle: '战国世记',
    title: '天下布武-战国世记',
    date: '2026-12-14',
    badge: '⏱',
    status: 'wip',
    mediaType: 'image',
    image: '/uploads/mxmkvnl88308vp.png',
    videoBvid: '',
    videoUrl: '',
    playUrl: '',
    content: '',
    showSupport: true,
    showDownload: true,
    coffeeText: '',
    qrcode: '',
    downloadTitle: '',
    downloadUrl: '',
    downloadCode: ''
  },
  {
    id: 'suoha',
    group: 'game',
    menuTitle: '日本战国梭哈',
    title: '日本战国梭哈',
    date: '2026-12-22',
    badge: '✅',
    status: 'done',
    mediaType: 'play',
    image: '/uploads/suoha-cover.jpg',
    videoBvid: '',
    videoUrl: '',
    playUrl: '/game3/index.html',
    content: '',
    showSupport: false,
    showDownload: false,
    coffeeText: '',
    qrcode: '',
    downloadTitle: '',
    downloadUrl: '',
    downloadCode: ''
  },
  {
    id: 'nba',
    group: 'tool',
    menuTitle: 'NBA历史数据库',
    title: 'NBA历史数据库',
    date: '',
    badge: '✅',
    status: 'done',
    mediaType: 'image',
    image: '',
    videoBvid: '',
    videoUrl: '',
    playUrl: '',
    content: 'NBA 历史数据查询工具正在整理中，网盘链接与功能介绍待更新。\n\n这里预先留好日志入口，后续上传网盘后在后台填入下载链接和介绍即可发布。',
    showSupport: true,
    showDownload: true,
    coffeeText: '',
    qrcode: '',
    downloadTitle: 'NBA历史数据库',
    downloadUrl: '',
    downloadCode: ''
  }
];

const DEFAULT_DATA = {
  // 默认密码的 scrypt 哈希（仅首次初始化使用，登录后请尽快修改密码）
  adminPassword: 'scrypt$6a409375afb4d80b12230bf5faf108c9$103ebe5d480be850f3031365adcba8b2cdddaf7d0dd1234cb27a87af2179ec3fd78c97196081e0449456906778c486b2b89e8e917fd4cb76e8bbf3f74366875d',
  home: {    siteTitle: '日本战国版霸王的大陆',
    heroEyebrow: 'HOBBY GAME · 免费发布',
    heroTitle: '日本战国版霸王的大陆',
    heroSubtitle: '以 HD-2D 风格重制童年经典，把战场从三国搬到日本战国。业余时间制作，纯粹自娱自乐。',
    footerText: '业余爱好作品 · 免费发布 · 非商业二创',
    pinnedLog: {
      title: '日本战国版霸王的大陆',
      date: '2026-06-01',
      videoBvid: 'BV1Any3zeETL',
      videoUrl: 'https://www.bilibili.com/video/BV1Any3zeETL/?spm_id_from=333.1387.list.card_archive.click&vd_source=4f1f6a317450dd014fab48bb0e08a528',
      content: PINNED_CONTENT,
      coffeeText: '☕ 请我喝杯咖啡。游戏是业余时间做的爱好者作品，免费发布。如果让你找回当年的快乐，欢迎请我喝杯咖啡。',
      qrcode: '/assets/qrcode.jpg',
      downloadTitle: 'Windows、安卓安装包',
      downloadUrl: 'https://pan.baidu.com/s/1Wz2ZhcC4irQpwxinp3vzaw?pwd=4baw',
      downloadCode: '4baw'
    },
    game2: {
      title: '天下布武-战国世记',
      date: '2026-12-14',
      image: '/uploads/mxmkvnl88308vp.png',
      content: '设想的是分为城下町 3D 建设和大地图军事界面，有点类似《信长之野望 11 天下创世》+《三国志 9》，目前基本功能已经实现，自己已打通关一遍，正在做优化和数据平衡。'
    },
    game3: {
      title: '战国梭哈',
      date: '2026-12-22',
      image: '/uploads/suoha-cover.jpg',
      playUrl: '/game3/index.html',
      content: '日本战国 · 五张牌梭哈。乱世酒场，以牌会友，赢尽武将囊中军资，待其落魄，邀入麾下，共图天下。16 位战国武将可收集，点击图片即可全屏开玩。'
    },
    support: {
      coffeeText: '☕ 游戏是业余时间做的爱好者作品，免费发布。如果让你找回当年的快乐，欢迎请我喝杯咖啡。你们的支持是我制作的动力！',
      qrcode: '/assets/qrcode.jpg'
    },
    entries: DEFAULT_ENTRIES
  },
  logs: [],
  messages: [],
  stats: {},
  visits: [],
  island: {
    brandName: '刀刀的小岛',
    tagline: '日本战国版霸王的大陆',
    about: [
      '你好，我是刀刀。非常喜欢玩三国志和信长之野望系列，其中 FC《三国志II 霸王的大陆》是童年经典。看到有大神用 HD-2D 风格重制了霸王的大陆，玩了以后又找回童年通宵战斗的快乐，于是站在开源的肩膀上，做了这个日本战国版。',
      '纯粹自娱自乐，不喜勿喷。游戏免费发布，业余时间慢慢做，还在持续优化测试中。遇到 bug 或者有玩法建议，欢迎在网站留言板告诉我。',
      '声明：本作为爱好者非商业二创，与原作及其版权方无关；立绘由 AI 生成；如有侵权请联系删除。'
    ],
    handbook: []
  }
};

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

// 把旧版 pinnedLog / game2 / game3 的内容平滑迁移到统一 entries 结构
function normalizeEntries(savedHome) {
  const defaults = clone(DEFAULT_ENTRIES);
  const saved = Array.isArray(savedHome.entries) ? savedHome.entries : null;
  if (!saved || !saved.length) {
    const p = savedHome.pinnedLog || {};
    const g2 = savedHome.game2 || {};
    const g3 = savedHome.game3 || {};
    const map = {
      sengoku: {
        title: p.title, date: p.date, content: p.content,
        videoBvid: p.videoBvid, videoUrl: p.videoUrl,
        coffeeText: p.coffeeText, qrcode: p.qrcode,
        downloadTitle: p.downloadTitle, downloadUrl: p.downloadUrl, downloadCode: p.downloadCode
      },
      sengoku2: { title: g2.title, date: g2.date, image: g2.image, content: g2.content },
      suoha: { title: g3.title, date: g3.date, image: g3.image, playUrl: g3.playUrl, content: g3.content }
    };
    defaults.forEach(function (item) {
      const patch = map[item.id];
      if (!patch) return;
      Object.keys(patch).forEach(function (k) {
        if (patch[k] !== undefined && patch[k] !== '') item[k] = patch[k];
      });
    });
    return defaults;
  }
  const byId = {};
  saved.forEach(function (s) { if (s && s.id) byId[s.id] = s; });
  return defaults.map(function (def) {
    const s = byId[def.id];
    return s ? Object.assign({}, def, s) : def;
  });
}

function loadData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
      // 深合并：新增字段能自动补齐，同时保留用户已改内容
      const base = clone(DEFAULT_DATA);
      const savedHome = (parsed.home && typeof parsed.home === 'object') ? parsed.home : {};
      const mergedHome = Object.assign({}, base.home, savedHome);
      mergedHome.pinnedLog = Object.assign({}, base.home.pinnedLog, savedHome.pinnedLog || {});
      mergedHome.game2 = Object.assign({}, base.home.game2, savedHome.game2 || {});
      mergedHome.game3 = Object.assign({}, base.home.game3, savedHome.game3 || {});
      mergedHome.support = Object.assign({}, base.home.support, savedHome.support || {});
      mergedHome.entries = normalizeEntries(savedHome);
      const merged = Object.assign(base, parsed);
      merged.home = mergedHome;
      if (!Array.isArray(savedHome.entries)) {
        fs.writeFileSync(DATA_FILE, JSON.stringify(merged, null, 2));
      }
      return merged;
    }
  } catch (e) {
    console.error('读取数据库失败，将使用默认数据：', e.message);
  }
  const data = clone(DEFAULT_DATA);
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  return data;
}

let db = loadData();

function persist() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2));
}

const sessions = new Map();
const SESSION_TTL = 24 * 60 * 60 * 1000;

function tokenFrom(req) {
  const header = req.headers['x-auth-token'];
  if (header) return String(header);
  const cookie = req.headers.cookie || '';
  const match = cookie.match(/sg_admin=([^;]+)/);
  return match ? match[1] : null;
}

function isAuthed(req) {
  const token = tokenFrom(req);
  if (!token) return false;
  const expires = sessions.get(token);
  if (!expires) return false;
  if (expires < Date.now()) {
    sessions.delete(token);
    return false;
  }
  return true;
}

function createToken() {
  const token = crypto.randomBytes(24).toString('hex');
  sessions.set(token, Date.now() + SESSION_TTL);
  return token;
}

// —— 密码安全：scrypt 加盐哈希存储，杜绝明文落盘 ——
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return 'scrypt$' + salt + '$' + derived;
}

function verifyPassword(input, stored) {
  if (typeof stored === 'string' && stored.startsWith('scrypt$')) {
    const [, salt, digest] = stored.split('$');
    if (!salt || !digest) return false;
    const derived = crypto.scryptSync(String(input), salt, 64);
    const expected = Buffer.from(digest, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected); // 恒定时间比较，防时序侧信道
  }
  // 兼容旧版明文密码：恒定时间比较
  const a = Buffer.from(String(input));
  const b = Buffer.from(String(stored || ''));
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

// 登录失败限流：防止暴力破解
const loginFails = new Map();
const LOGIN_MAX_FAILS = 5;
const LOGIN_LOCK_MS = 5 * 60 * 1000;
function loginLocked(ip) {
  const rec = loginFails.get(ip);
  if (!rec) return false;
  if (rec.count >= LOGIN_MAX_FAILS && Date.now() - rec.first < LOGIN_LOCK_MS) return true;
  if (Date.now() - rec.first >= LOGIN_LOCK_MS) loginFails.delete(ip);
  return false;
}
function recordLoginFail(ip) {
  const rec = loginFails.get(ip);
  if (!rec || Date.now() - rec.first >= LOGIN_LOCK_MS) loginFails.set(ip, { count: 1, first: Date.now() });
  else rec.count += 1;
}
function clearLoginFails(ip) { loginFails.delete(ip); }

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

// 内网/保留地址判定
function isInternalIp(ip) {
  return !ip || /^(127\.|10\.|192\.168\.|169\.254\.|100\.64\.|0\.|172\.(1[6-9]|2\d|3[01])\.|::1$|fc00:|fd00:|fe80:|unknown)/i.test(ip);
}

// 从请求中提取客户端 IP：x-forwarded-for 代理链最左侧的公网地址即最初客户端；
// x-real-ip 在多层代理下常为网关内网 IP，故仅作兜底。仅用于后台展示。
function clientIp(req) {
  const fwd = String(req.headers['x-forwarded-for'] || '');
  const chain = fwd.split(',').map((s) => s.trim()).filter(Boolean);
  let raw = chain.find((ip) => !isInternalIp(ip)) || '';
  if (!raw) raw = String(req.headers['x-real-ip'] || '').trim();
  if (!raw || isInternalIp(raw)) raw = String((req.socket && req.socket.remoteAddress) || '');
  raw = raw.replace(/^::ffff:/, '').trim().slice(0, 60);
  return raw && !isInternalIp(raw) ? raw : '未知';
}

// 过滤平台健康检查、探针、命令行脚本请求，只统计真实浏览器打开首页
function isBrowserVisit(req) {
  const ua = String(req.headers['user-agent'] || '');
  if (!ua) return false;
  if (/Go-http-client|kube-probe|health.?check|curl\/|wget\/|python-requests|libwww-perl|HeadlessChrome|ApacheBench/i.test(ua)) return false;
  return /Mozilla\//i.test(ua);
}

// 对外公开的留言字段：剔除 IP 等仅管理员可见的信息
function publicMessage(item) {
  return {
    id: item.id,
    username: item.username,
    content: item.content,
    createdAt: item.createdAt,
    public: item.public,
    reply: item.reply,
    repliedAt: item.repliedAt
  };
}

// 按中国时区记录每日首页访问量
function todayKey() {
  return new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

// IP 归属地查询：带缓存 + 超时降级，查询失败不影响访问
const regionCache = new Map();
function lookupRegion(ip) {
  if (!ip || ip === '未知') return Promise.resolve('未知地区');
  if (isInternalIp(ip)) return Promise.resolve('本地/内网');
  if (regionCache.has(ip)) return Promise.resolve(regionCache.get(ip));
  return new Promise((resolve) => {
    const url = 'http://ip-api.com/json/' + encodeURIComponent(ip) +
      '?lang=zh-CN&fields=status,country,regionName,city';
    let done = false;
    const finish = (value) => {
      if (done) return;
      done = true;
      regionCache.set(ip, value);
      resolve(value);
      persist();
    };
    try {
      const req = http.get(url, (res) => {
        let raw = '';
        res.on('data', (chunk) => { raw += chunk; if (raw.length > 4096) req.destroy(); });
        res.on('end', () => {
          try {
            const data = JSON.parse(raw);
            if (data && data.status === 'success') {
              const parts = [data.country, data.regionName, data.city].filter(Boolean);
              finish(parts.join(' ') || '未知地区');
            } else {
              finish('未知地区');
            }
          } catch (e) {
            finish('未知地区');
          }
        });
      });
      req.setTimeout(3500, () => { req.destroy(); finish('未知地区'); });
      req.on('error', () => finish('未知地区'));
    } catch (e) {
      finish('未知地区');
    }
  });
}

const VISITS_LIMIT = 100;
const VISIT_DEDUPE_MS = 5000; // 同一 IP 5 秒内重复请求只计一次，排除代理链/预取重复计数
const recentVisitAt = new Map();

function recordVisit(req) {
  // 平台探针、健康检查、脚本请求不计入访问量与访客记录
  if (!isBrowserVisit(req)) return;
  const ip = clientIp(req);
  const now = Date.now();
  if (ip !== '未知') {
    const last = recentVisitAt.get(ip) || 0;
    if (now - last < VISIT_DEDUPE_MS) return;
    recentVisitAt.set(ip, now);
  }

  if (!db.stats || typeof db.stats !== 'object') db.stats = {};
  const day = todayKey();
  db.stats[day] = (db.stats[day] || 0) + 1;

  // 记录最近访问（IP + 地区 + 时间），仅后台可见
  if (!Array.isArray(db.visits)) db.visits = [];
  const visit = {
    id: uid(),
    ip,
    region: regionCache.get(ip) || '查询中…',
    time: now
  };
  db.visits.unshift(visit);
  if (db.visits.length > VISITS_LIMIT) db.visits.length = VISITS_LIMIT;
  persist();
  // 异步补全地区，不阻塞响应
  if (ip !== '未知' && !regionCache.has(ip)) {
    lookupRegion(ip).then((region) => {
      const target = db.visits.find((v) => v.id === visit.id);
      if (target) { target.region = region; persist(); }
    });
  }
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4'
};

function json(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 8 * 1024 * 1024) req.destroy();
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(new Error('请求格式错误'));
      }
    });
    req.on('error', reject);
  });
}

const ISLAND_DIR = path.join(PUBLIC_DIR, 'island-dist');

function resolveStatic(root, rel) {
  const filePath = path.join(root, rel);
  if (filePath !== root && !filePath.startsWith(root + path.sep)) return null;
  try {
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      const indexFile = path.join(filePath, 'index.html');
      return fs.existsSync(indexFile) ? indexFile : null;
    }
    return filePath;
  } catch (e) {
    return null;
  }
}

const ISLAND_TEXT_EXT = new Set(['.html', '.htm', '.js', '.json', '.css', '.txt', '.xml', '.svg']);

// 可选：仅当部署在需要分享码的网关后才设置 SHARE_CODE 环境变量；默认完全独立，不注入任何分享码
const SHARE_CODE = process.env.SHARE_CODE || '';

// 兼容注入：公网网关要求每个请求都带 sharecode，否则返回 403「链接不完整」。
// 主页面带了参数，但页面内的 CSS/JS/图片/API/iframe 子请求默认不带，
// 在部分浏览器（如搜狗浏览器）下会被拦截。这里在返回 HTML 时统一注入：
// 1) 所有站内资源链接追加 sharecode；2) 一段 ES5 引导脚本，让动态 fetch/XHR 也自动带上。
const SHARE_BOOT_SCRIPT = `<script>
(function(){
  var sc = '';
  try {
    var m = location.search.match(/[?&]sharecode=([^&]+)/);
    if (m) { sc = decodeURIComponent(m[1]); }
    else { sc = sessionStorage.getItem('sg_sc') || ''; }
    if (sc) sessionStorage.setItem('sg_sc', sc);
  } catch(e) {}
  window.SG_SC = sc || '${SHARE_CODE}';
  window.sgUrl = function(u){
    if (!u || typeof u !== 'string') return u;
    if (!window.SG_SC) return u;
    if (/^(https?:)?\\/\\//i.test(u) || /^(data:|blob:|javascript:|mailto:|tel:|#)/i.test(u)) return u;
    if (u.indexOf('sharecode=') >= 0) return u;
    return u + (u.indexOf('?') >= 0 ? '&' : '?') + 'sharecode=' + encodeURIComponent(window.SG_SC);
  };
  if (window.fetch) {
    var origFetch = window.fetch;
    window.fetch = function(input, init){
      if (typeof input === 'string') input = window.sgUrl(input);
      return origFetch.call(this, input, init);
    };
  }
  if (window.XMLHttpRequest) {
    var origOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function(method, url){
      return origOpen.apply(this, [method, window.sgUrl(url)].concat(Array.prototype.slice.call(arguments, 2)));
    };
  }
  // 修正指向本站的绝对链接（如小岛页面里的站内导航）也补上 sharecode
  function fixLinks(){
    if (!window.SG_SC) return;
    var els = document.querySelectorAll('a[href],img[src],link[href],script[src],iframe[src]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var attr = el.hasAttribute('href') ? 'href' : 'src';
      var val = el.getAttribute(attr);
      if (!val || val.charAt(0) === '#' || val.indexOf('sharecode=') >= 0) continue;
      var abs = val;
      try { abs = new URL(val, location.href).href; } catch(e) { continue; }
      if (abs.indexOf(location.protocol + '//' + location.host + '/') === 0) {
        el.setAttribute(attr, val + (val.indexOf('?') >= 0 ? '&' : '?') + 'sharecode=' + encodeURIComponent(window.SG_SC));
      }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fixLinks);
  else setTimeout(fixLinks, 0);
})();
</script>`;

function injectShareCompat(html) {
  if (!SHARE_CODE) return html;
  // 注入引导脚本到 <head> 起始处（须早于其他脚本执行）
  if (/<head[^>]*>/i.test(html)) {
    html = html.replace(/<head([^>]*)>/i, '<head$1>' + SHARE_BOOT_SCRIPT);
  } else {
    html = SHARE_BOOT_SCRIPT + html;
  }
  // 为所有站内 src/href 属性追加 sharecode（跳过外链、锚点、data、空值）
  return html.replace(/\b(src|href)\s*=\s*("([^"]*)"|'([^']*)')/gi, function (full, attr, quoted, dq, sq) {
    const val = dq !== undefined ? dq : sq;
    if (!val) return full;
    if (/^(https?:)?\/\//i.test(val) || /^(data:|blob:|javascript:|mailto:|tel:|#)/i.test(val)) return full;
    if (val.indexOf('sharecode=') >= 0) return full;
    const q = quoted.charAt(0);
    const hashIdx = val.indexOf('#');
    let base = val, hash = '';
    if (hashIdx >= 0) { base = val.slice(0, hashIdx); hash = val.slice(hashIdx); }
    const sep = base.indexOf('?') >= 0 ? '&' : '?';
    return attr + '=' + q + base + sep + 'sharecode=' + SHARE_CODE + hash + q;
  });
}

// ============================================================
// 内联资源：彻底规避部分浏览器（搜狗高速模式等）对带 sharecode 的
// 子请求丢弃参数 / 缓存旧版导致图片不显示、游戏3打不开的问题。
// 关键图片与游戏3全部内联为 data URI，主页面只需一次带 sharecode 的请求。
// ============================================================
const dataUriCache = new Map();
function dataUriOf(fp) {
  try {
    const st = fs.statSync(fp);
    const key = fp + ':' + st.mtimeMs + ':' + st.size;
    if (dataUriCache.has(key)) return dataUriCache.get(key);
    const buf = fs.readFileSync(fp);
    let mime = (MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream').split(';')[0];
    // 按文件头校正真实图片类型（部分 .jpg 实际为 PNG）
    if (buf.length > 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) mime = 'image/png';
    else if (buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) mime = 'image/jpeg';
    else if (buf.slice(0, 4).toString() === 'GIF8') mime = 'image/gif';
    else if (buf.slice(0, 4).toString() === 'RIFF' && buf.slice(8, 12).toString() === 'WEBP') mime = 'image/webp';
    const uri = 'data:' + mime + ';base64,' + buf.toString('base64');
    dataUriCache.clear();
    dataUriCache.set(key, uri);
    return uri;
  } catch (e) {
    return '';
  }
}

// 把以 /uploads/ 或 /game3/ 开头的站内路径映射到磁盘文件
function localPublicFile(urlPath) {
  if (!urlPath || typeof urlPath !== 'string') return '';
  const clean = urlPath.split('?')[0].split('#')[0];
  if (!/^\/(uploads|game3|assets)\//i.test(clean)) return '';
  const fp = path.join(PUBLIC_DIR, clean.replace(/^\/+/, ''));
  if (!fp.startsWith(PUBLIC_DIR + path.sep)) return '';
  return fp;
}

// 为首页注入关键图片的内联 data URI（各条目图片 + 收款码）
function buildHomeInlineAssets() {
  const home = (db && db.home) || {};
  const support = home.support || {};
  const pinned = home.pinnedLog || {};
  const out = {};
  const qrfp = localPublicFile(support.qrcode || pinned.qrcode || '/assets/qrcode.jpg');
  if (qrfp) out.qrImage = dataUriOf(qrfp);
  (Array.isArray(home.entries) ? home.entries : []).forEach(function (item) {
    if (!item || !item.image || !item.id) return;
    const fp = localPublicFile(item.image);
    if (!fp) return;
    const inlineJpg = fp.replace(/\.png$/i, '-inline.jpg');
    out['entry_' + item.id] = dataUriOf(fs.existsSync(inlineJpg) ? inlineJpg : fp);
  });
  return out;
}

function injectHomeInlineAssets(html) {
  const assets = buildHomeInlineAssets();
  if (!assets.qrImage && Object.keys(assets).length <= 1) return html;
  // 直接把首页打赏二维码内联为 data URI：即使 JS/子请求被拦截也能显示
  if (assets.qrImage) {
    const re = /(<img\b[^>]*\bid=["']qrImage["'][^>]*\bsrc=["'])[^"']*(["'])/i;
    html = html.replace(re, '$1' + assets.qrImage + '$2');
  }
  // 各条目图片以映射暴露给动态日志页渲染（entry_<id>）
  const entryAssets = {};
  Object.keys(assets).forEach(function (k) {
    if (k !== 'qrImage') entryAssets[k] = assets[k];
  });
  if (Object.keys(entryAssets).length) {
    const tag = '<script>window.SG_INLINE_ASSETS=' + JSON.stringify(entryAssets) + ';</script>';
    if (/<head[^>]*>/i.test(html)) html = html.replace(/<head([^>]*)>/i, '<head$1>' + tag);
    else html = tag + html;
  }
  return html;
}

// 生成完全自包含的游戏3 HTML（CSS/JS/图片全部内联，无需任何子请求）
const GAME3_DIR = path.join(PUBLIC_DIR, 'game3');
let standaloneCache = { key: '', html: '' };
function game3Signature() {
  try {
    const files = [];
    function walk(dir) {
      for (const name of fs.readdirSync(dir)) {
        const fp = path.join(dir, name);
        const st = fs.statSync(fp);
        if (st.isDirectory()) walk(fp);
        else files.push(fp + ':' + st.mtimeMs + ':' + st.size);
      }
    }
    walk(GAME3_DIR);
    return files.sort().join('|');
  } catch (e) {
    return '';
  }
}

function buildGame3Standalone() {
  const sig = game3Signature();
  if (!sig) return '';
  if (standaloneCache.key === sig && standaloneCache.html) return standaloneCache.html;
  try {
    let html = fs.readFileSync(path.join(GAME3_DIR, 'index.html'), 'utf8');
    // 内联 CSS
    html = html.replace(/<link\b[^>]*href=["']([^"']+\.css)["'][^>]*>/gi, function (full, href) {
      const fp = path.join(GAME3_DIR, href.split('?')[0]);
      const css = fs.readFileSync(fp, 'utf8').replace(/<\/style>/gi, '<\\/style>');
      return '<style>' + css + '</style>';
    });
    // 内联 JS（保持原顺序）
    html = html.replace(/<script\b[^>]*src=["']([^"']+\.js)["'][^>]*><\/script>/gi, function (full, src) {
      const fp = path.join(GAME3_DIR, src.split('?')[0]);
      const js = fs.readFileSync(fp, 'utf8').replace(/<\/script>/gi, '<\\/script>');
      return '<script>' + js + '</script>';
    });
    // 替换所有 assets/ 图片引用为 data URI
    html = html.replace(/assets\/([a-zA-Z0-9_.-]+\.(?:jpg|jpeg|png|webp|gif))/gi, function (full, name) {
      const uri = dataUriOf(path.join(GAME3_DIR, 'assets', name));
      return uri || full;
    });
    standaloneCache = { key: sig, html };
    return html;
  } catch (e) {
    return '';
  }
}

// 只允许纯文本，避免把 HTML/脚本注入到页面里
function cleanText(value, maxLength) {
  return String(value == null ? '' : value)
    .replace(/[<>&"'`]/g, '')
    .trim()
    .slice(0, maxLength);
}

// —— 日志富文本：只保留白名单标签与安全样式 ——
const ALLOWED_TAGS = new Set([
  'p', 'br', 'strong', 'b', 'em', 'i', 'u', 's', 'span', 'div',
  'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'blockquote', 'img', 'a', 'hr'
]);

const STYLE_PROP_RULES = {
  color: (value) => /^#[0-9a-f]{3,8}$/.test(value) || /^rgba?\([\d\s.,%]+\)$/.test(value) || /^[a-z]{3,20}$/.test(value),
  'font-size': (value) => /^\d+(\.\d+)?(px|em|rem|%)$/.test(value),
  'font-weight': (value) => /^(normal|bold|[1-9]00)$/.test(value),
  'text-align': (value) => /^(left|center|right|justify)$/.test(value),
  'text-decoration': (value) => /^(none|underline|line-through)$/.test(value),
  width: (value) => /^\d+(\.\d+)?(px|em|rem|%)$/.test(value) || value === 'auto',
  height: (value) => /^\d+(\.\d+)?(px|em|rem|%)$/.test(value) || value === 'auto',
  'max-width': (value) => /^\d+(\.\d+)?(px|em|rem|%)$/.test(value),
  'border-radius': (value) => /^\d+(\.\d+)?(px|em|rem|%)$/.test(value),
  display: (value) => /^(block|inline|inline-block)$/.test(value),
  margin: (value) => /^[0-9a-z.%\s-]{1,60}$/.test(value)
};

function sanitizeStyle(rawStyle) {
  const kept = [];
  String(rawStyle || '').split(';').forEach((declaration) => {
    const colon = declaration.indexOf(':');
    if (colon < 0) return;
    const prop = declaration.slice(0, colon).trim().toLowerCase();
    const value = declaration.slice(colon + 1).trim().toLowerCase();
    const rule = STYLE_PROP_RULES[prop];
    if (rule && !/url|expression|javascript/i.test(value) && rule(value)) {
      kept.push(prop + ':' + value);
    }
  });
  return kept.join(';');
}

function sanitizeTag(tagName, attrString, isClosing) {
  const name = String(tagName || '').toLowerCase();
  if (!ALLOWED_TAGS.has(name)) return '';
  if (isClosing) return '</' + name + '>';
  if (name === 'br' || name === 'hr') return '<' + name + '>';

  const attrs = [];
  const attrRe = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'>`]+))/g;
  let match;
  while ((match = attrRe.exec(attrString || ''))) {
    const key = match[1].toLowerCase();
    const value = match[3] !== undefined ? match[3] : match[4] !== undefined ? match[4] : (match[5] || '');
    if (key === 'style') {
      const style = sanitizeStyle(value);
      if (style) attrs.push('style="' + style + '"');
    } else if (name === 'img' && key === 'src') {
      if (/^\/uploads\/[a-z0-9-]+\.(png|jpg|jpeg|webp|gif)$/i.test(value)) {
        attrs.push('src="' + value + '"');
      }
    } else if (name === 'img' && key === 'alt') {
      attrs.push('alt="' + value.replace(/["<>]/g, '') + '"');
    } else if (name === 'a' && key === 'href') {
      if (/^https?:\/\/[^\s"'<>]+$/i.test(value)) {
        attrs.push('href="' + value + '"');
        attrs.push('target="_blank"');
        attrs.push('rel="noopener noreferrer"');
      }
    }
  }
  return '<' + name + (attrs.length ? ' ' + attrs.join(' ') : '') + '>';
}

function sanitizeRichHtml(input) {
  let html = String(input || '').slice(0, 120000);
  html = html.replace(/<!--[\s\S]*?-->/g, '');
  html = html.replace(/<(script|style|iframe|object|embed|form|input|textarea|select|button|link|meta|base|svg|math)\b[\s\S]*?<\/\1\s*>/gi, '');
  html = html.replace(/<(script|style|iframe|object|embed|form|input|textarea|select|button|link|meta|base|svg|math)\b[^>]*\/?>/gi, '');
  html = html.replace(/<\/?([a-zA-Z][a-zA-Z0-9]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/g, (full, tag, attrs) =>
    sanitizeTag(tag, attrs || '', /^<\//.test(full))
  );
  html = html.replace(/<(?!\/?(?:p|br|strong|b|em|i|u|s|span|div|ul|ol|li|h[1-4]|blockquote|img|a|hr)\b)/gi, '&lt;');
  return html.trim().slice(0, 120000);
}

function htmlToText(html) {
  return String(html || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function islandConfig() {
  const base = DEFAULT_DATA.island;
  const saved = db.island && typeof db.island === 'object' ? db.island : {};
  return {
    brandName: String(saved.brandName || base.brandName),
    tagline: String(saved.tagline || base.tagline),
    about: Array.isArray(saved.about) ? saved.about : base.about,
    handbook: Array.isArray(saved.handbook) ? saved.handbook : base.handbook
  };
}

// 小岛是静态构建产物，这里把品牌名与小岛副标题做实时替换
function applyIslandBrand(text) {
  const config = islandConfig();
  let output = text.split('刀刀的小岛').join(config.brandName);
  if (config.tagline) {
    output = output
      .split('<small>日本战国版霸王的大陆</small>')
      .join('<small>' + config.tagline + '</small>');
  }
  return output;
}

function sendFile(res, filePath) {
  fs.readFile(filePath, (err, buffer) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('页面不存在');
    }
    const ext = path.extname(filePath).toLowerCase();
    let body = buffer;
    const isHtml = ext === '.html' || ext === '.htm';
    if (filePath.startsWith(ISLAND_DIR + path.sep) && ISLAND_TEXT_EXT.has(ext)) {
      body = Buffer.from(applyIslandBrand(buffer.toString('utf8')), 'utf8');
    }
    if (isHtml) {
      let text = injectShareCompat(body.toString('utf8'));
      if (filePath === path.join(PUBLIC_DIR, 'index.html')) {
        text = injectHomeInlineAssets(text);
      }
      body = Buffer.from(text, 'utf8');
    }
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-store'
    });
    res.end(body);
  });
}

function serveStatic(req, res, pathname) {
  let rel = decodeURIComponent(pathname);
  if (rel === '') rel = '/';
  // 显式禁止访问数据目录（双保险，防止密码哈希/访客记录被静态读取）
  if (/^\/?data(\/|$)/i.test(rel)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('页面不存在');
  }
  // 小岛首页
  if (rel === '/island' || rel === '/island/') {
    return sendFile(res, path.join(ISLAND_DIR, 'index.html'));
  }
  // 游戏3自包含版（全部资源内联，无需带 sharecode 的子请求）
  if (rel === '/game3/standalone.html' || rel === '/game3/standalone') {
    const html = buildGame3Standalone();
    if (html) {
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store'
      });
      return res.end(html);
    }
    return sendFile(res, path.join(GAME3_DIR, 'index.html'));
  }
  if (rel === '/') rel = '/index.html';
  // 先找站点文件，找不到再找小岛子站（它的页面用根路径链接）
  let filePath = resolveStatic(PUBLIC_DIR, rel);
  if (!filePath) filePath = resolveStatic(ISLAND_DIR, rel);
  if (!filePath) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('页面不存在');
  }
  sendFile(res, filePath);
}

function requireAuth(req, res) {
  if (!isAuthed(req)) {
    json(res, 401, { ok: false, error: '请先登录管理后台' });
    return false;
  }
  return true;
}

async function handleApi(req, res, url) {
  const p = url.pathname;
  const m = req.method;

  // 管理员登录（含失败限流；旧明文密码首次登录成功自动升级为哈希）
  if (p === '/api/login' && m === 'POST') {
    const ip = clientIp(req);
    if (loginLocked(ip)) {
      return json(res, 429, { ok: false, error: '尝试次数过多，请 5 分钟后再试' });
    }
    const body = await readBody(req);
    if (verifyPassword(body.password, db.adminPassword)) {
      clearLoginFails(ip);
      if (typeof db.adminPassword === 'string' && !db.adminPassword.startsWith('scrypt$')) {
        db.adminPassword = hashPassword(db.adminPassword);
        persist();
      }
      // 每次成功登录都使旧会话失效，保证同一时刻只有一个有效登录态
      sessions.clear();
      return json(res, 200, { ok: true, token: createToken() });
    }
    recordLoginFail(ip);
    return json(res, 401, { ok: false, error: '密码不正确' });
  }

  if (p === '/api/verify' && m === 'GET') {
    return json(res, 200, { ok: true, authed: isAuthed(req) });
  }

  // 退出登录：销毁服务端会话
  if (p === '/api/logout' && m === 'POST') {
    const currentToken = tokenFrom(req);
    if (currentToken) sessions.delete(currentToken);
    return json(res, 200, { ok: true });
  }

  // 每日访问统计（仅管理员）
  if (p === '/api/stats' && m === 'GET') {
    if (!requireAuth(req, res)) return;
    return json(res, 200, { ok: true, stats: db.stats || {}, today: todayKey() });
  }

  // 最近访问记录（IP + 地区 + 时间，仅管理员）
  if (p === '/api/visits' && m === 'GET') {
    if (!requireAuth(req, res)) return;
    const visits = Array.isArray(db.visits) ? db.visits.slice(0, 10) : [];
    return json(res, 200, {
      ok: true,
      visits: visits.map((v) => ({ ip: v.ip, region: v.region, time: v.time }))
    });
  }

  // 一次性获取公开数据
  if (p === '/api/state' && m === 'GET') {
    return json(res, 200, {
      ok: true,
      home: db.home,
      logs: db.logs,
      messages: db.messages.filter((item) => item.public).map(publicMessage)
    });
  }

  // 小岛内容：名称、副标题、关于页文案、上手指南
  if (p === '/api/island') {
    if (m === 'GET') return json(res, 200, { ok: true, island: islandConfig() });
    if (m === 'PUT') {
      if (!requireAuth(req, res)) return;
      const body = await readBody(req);
      const input = body && body.island && typeof body.island === 'object' ? body.island : {};
      const current = islandConfig();
      const about = Array.isArray(input.about)
        ? input.about.slice(0, 20).map((item) => String(item || '').slice(0, 3000).trim())
        : current.about;
      const handbook = Array.isArray(input.handbook)
        ? input.handbook.slice(0, 50).map((item, index) => ({
            slug: 'ch' + String(index + 1).padStart(2, '0'),
            no: cleanText(item.no, 10) || String(index + 1).padStart(2, '0'),
            title: cleanText(item.title, 100) || '未命名章节',
            sub: cleanText(item.sub, 30),
            desc: cleanText(item.desc, 300),
            body: String(item.body || '').slice(0, 30000)
          }))
        : current.handbook;
      db.island = {
        brandName: cleanText(input.brandName, 40) || current.brandName,
        tagline: cleanText(input.tagline, 60),
        about,
        handbook
      };
      persist();
      return json(res, 200, { ok: true, island: islandConfig() });
    }
  }

  // 首页文字与置顶日志
  if (p === '/api/home') {
    if (m === 'GET') return json(res, 200, { ok: true, home: db.home });
    if (m === 'PUT') {
      if (!requireAuth(req, res)) return;
      const body = await readBody(req);
      if (!body || typeof body !== 'object') return json(res, 400, { ok: false, error: '参数错误' });
      if (Array.isArray(body.entries)) {
        body.entries = normalizeEntries({ entries: body.entries }).map(function (item) {
          return Object.assign({}, item, {
            menuTitle: cleanText(item.menuTitle, 40) || cleanText(item.title, 40),
            title: cleanText(item.title, 100),
            badge: cleanText(item.badge, 8),
            date: cleanText(item.date, 20),
            image: cleanText(item.image, 300),
            videoBvid: cleanText(item.videoBvid, 40),
            videoUrl: cleanText(item.videoUrl, 500),
            playUrl: cleanText(item.playUrl, 300),
            downloadTitle: cleanText(item.downloadTitle, 100),
            downloadUrl: cleanText(item.downloadUrl, 500),
            downloadCode: cleanText(item.downloadCode, 40),
            qrcode: cleanText(item.qrcode, 300),
            coffeeText: String(item.coffeeText || '').slice(0, 2000),
            content: String(item.content || '').slice(0, 30000)
          });
        });
      }
      db.home = Object.assign({}, db.home, body);
      persist();
      return json(res, 200, { ok: true, home: db.home });
    }
  }

  // 更新日志
  if (p === '/api/logs') {
    if (m === 'GET') return json(res, 200, { ok: true, logs: db.logs });
    if (m === 'POST') {
      if (!requireAuth(req, res)) return;
      const body = await readBody(req);
      const contentHtml = sanitizeRichHtml(body.content);
      if (!htmlToText(contentHtml) && !/<img\b/i.test(contentHtml)) {
        return json(res, 400, { ok: false, error: '日志内容不能为空' });
      }
      const log = {
        id: uid(),
        title: String(body.title || '').trim().slice(0, 200) || '未命名日志',
        date: String(body.date || new Date().toISOString().slice(0, 10)).slice(0, 20),
        content: contentHtml,
        format: 'html',
        createdAt: Date.now()
      };
      db.logs.unshift(log);
      persist();
      return json(res, 200, { ok: true, log });
    }
  }

  const logMatch = p.match(/^\/api\/logs\/([^/]+)$/);
  if (logMatch) {
    const id = logMatch[1];
    if (!requireAuth(req, res)) return;
    const index = db.logs.findIndex((item) => item.id === id);
    if (index < 0) return json(res, 404, { ok: false, error: '日志不存在' });
    if (m === 'PUT') {
      const body = await readBody(req);
      const current = db.logs[index];
      const nextContent = body.content !== undefined ? sanitizeRichHtml(body.content) : current.content;
      if (!htmlToText(nextContent) && !/<img\b/i.test(nextContent)) {
        return json(res, 400, { ok: false, error: '日志内容不能为空' });
      }
      db.logs[index] = {
        ...current,
        title: String(body.title !== undefined ? body.title : current.title).trim().slice(0, 200),
        date: String(body.date !== undefined ? body.date : current.date).slice(0, 20),
        content: nextContent,
        format: body.content !== undefined ? 'html' : (current.format || 'text'),
        updatedAt: Date.now()
      };
      persist();
      return json(res, 200, { ok: true, log: db.logs[index] });
    }
    if (m === 'DELETE') {
      db.logs.splice(index, 1);
      persist();
      return json(res, 200, { ok: true });
    }
  }

  // 留言：访客发布，默认仅管理员可见
  if (p === '/api/messages') {
    if (m === 'GET') {
      return json(res, 200, { ok: true, messages: db.messages.filter((item) => item.public).map(publicMessage) });
    }
    if (m === 'POST') {
      const body = await readBody(req);
      const username = String(body.username || '').trim().slice(0, 40) || '匿名玩家';
      const content = String(body.content || '').trim().slice(0, 3000);
      if (!content) return json(res, 400, { ok: false, error: '留言内容不能为空' });
      const message = {
        id: uid(),
        username,
        content,
        createdAt: Date.now(),
        ip: clientIp(req),
        public: false,
        reply: '',
        repliedAt: null
      };
      db.messages.unshift(message);
      persist();
      return json(res, 200, { ok: true, message });
    }
  }

  // 管理员查看全部留言
  if (p === '/api/messages/all' && m === 'GET') {
    if (!requireAuth(req, res)) return;
    return json(res, 200, { ok: true, messages: db.messages });
  }

  const msgAction = p.match(/^\/api\/messages\/([^/]+)\/(reply|public)$/);
  if (msgAction) {
    if (!requireAuth(req, res)) return;
    const id = msgAction[1];
    const action = msgAction[2];
    const item = db.messages.find((x) => x.id === id);
    if (!item) return json(res, 404, { ok: false, error: '留言不存在' });
    const body = await readBody(req);
    if (action === 'reply') {
      item.reply = String(body.reply || '').trim().slice(0, 3000);
      item.repliedAt = item.reply ? Date.now() : null;
    } else {
      item.public = Boolean(body.public);
    }
    persist();
    return json(res, 200, { ok: true, message: item });
  }

  const msgDelete = p.match(/^\/api\/messages\/([^/]+)$/);
  if (msgDelete && m === 'DELETE') {
    if (!requireAuth(req, res)) return;
    const index = db.messages.findIndex((x) => x.id === msgDelete[1]);
    if (index < 0) return json(res, 404, { ok: false, error: '留言不存在' });
    db.messages.splice(index, 1);
    persist();
    return json(res, 200, { ok: true });
  }

  // 日志图片上传（仅管理员，图片转存到 public/uploads）
  if (p === '/api/upload' && m === 'POST') {
    if (!requireAuth(req, res)) return;
    const body = await readBody(req);
    const match = String(body.data || '').match(/^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=\s]+)$/);
    if (!match) return json(res, 400, { ok: false, error: '只支持 PNG、JPG、WebP、GIF 图片' });
    const extMap = { png: 'png', jpeg: 'jpg', jpg: 'jpg', webp: 'webp', gif: 'gif' };
    const buffer = Buffer.from(match[2].replace(/\s/g, ''), 'base64');
    if (!buffer.length) return json(res, 400, { ok: false, error: '图片内容为空' });
    if (buffer.length > 4 * 1024 * 1024) return json(res, 413, { ok: false, error: '图片不能超过 4MB' });
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    const fileName = uid() + '.' + extMap[match[1].toLowerCase()];
    fs.writeFileSync(path.join(UPLOAD_DIR, fileName), buffer);
    return json(res, 200, { ok: true, url: '/uploads/' + fileName });
  }

  // 修改管理员密码（仅存哈希，不存明文）
  if (p === '/api/password' && m === 'PUT') {
    if (!requireAuth(req, res)) return;
    const body = await readBody(req);
    const newPassword = String(body.password || '').trim();
    if (newPassword.length < 4) return json(res, 400, { ok: false, error: '密码至少 4 位' });
    db.adminPassword = hashPassword(newPassword);
    persist();
    // 改密后使其他旧会话失效，仅保留当前会话
    const currentToken = tokenFrom(req);
    for (const t of sessions.keys()) if (t !== currentToken) sessions.delete(t);
    return json(res, 200, { ok: true });
  }

  return json(res, 404, { ok: false, error: '接口不存在' });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname.startsWith('/api/')) {
      return await handleApi(req, res, url);
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405);
      return res.end();
    }
    if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html')) {
      recordVisit(req);
    }
    return serveStatic(req, res, url.pathname);
  } catch (e) {
    console.error('请求处理出错：', e);
    if (!res.headersSent) json(res, 500, { ok: false, error: '服务器内部错误' });
    else res.end();
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`游戏站点已启动：http://0.0.0.0:${PORT}`);
});
