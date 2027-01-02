// Cloudflare Pages Functions: 移植自 server.js 的 /api/* 接口，数据存于 KV (SG_DB)
const DB_KEY = 'db';
const SESSION_TTL = 24 * 60 * 60 * 1000;
const LOGIN_MAX_FAILS = 5;
const LOGIN_LOCK_MS = 5 * 60 * 1000;
const VISITS_LIMIT = 100;
const VISIT_DEDUPE_MS = 5000;

const DEFAULT_ADMIN_PASSWORD =
  'scrypt$6a409375afb4d80b12230bf5faf108c9$103ebe5d480be850f3031365adcba8b2cdddaf7d0dd1234cb27a87af2179ec3fd78c97196081e0449456906778c486b2b89e8e917fd4cb76e8bbf3f74366875d';

const DEFAULT_ISLAND = {
  brandName: '刀刀的小岛',
  tagline: '日本战国版霸王的大陆',
  about: [],
  handbook: []
};

const DEFAULT_ENTRIES = [
  { id: 'sengoku', group: 'game', menuTitle: '日本战国霸王的大陆', title: '日本战国版霸王的大陆' },
  { id: 'sengoku2', group: 'game', menuTitle: '战国世记', title: '天下布武-战国世记' },
  { id: 'suoha', group: 'game', menuTitle: '日本战国梭哈', title: '日本战国梭哈' },
  { id: 'nba', group: 'tool', menuTitle: 'NBA历史数据库', title: 'NBA历史数据库' }
];

function json(code, obj) {
  return new Response(JSON.stringify(obj), {
    status: code,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function todayKey() {
  return new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function bytesToHex(buf) {
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(hex) {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

function timingSafeHex(a, b) {
  if (typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function pbkdf2Hex(password, saltHex, iterations) {
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(String(password)), 'PBKDF2', false, ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: hexToBytes(saltHex), iterations: iterations || 20000, hash: 'SHA-256' },
    key, 64 * 8
  );
  return bytesToHex(bits);
}

async function hashPassword(password) {
  const salt = bytesToHex(crypto.getRandomValues(new Uint8Array(16)));
  return 'pbkdf2$' + salt + '$' + await pbkdf2Hex(password, salt);
}

async function verifyPassword(input, stored) {
  if (typeof stored !== 'string') return false;
  if (stored.startsWith('pbkdf2$')) {
    const [, salt, digest] = stored.split('$');
    if (!salt || !digest) return false;
    return timingSafeHex(await pbkdf2Hex(input, salt), digest);
  }
  if (stored.startsWith('scrypt$')) {
    const [, salt, digest] = stored.split('$');
    if (!salt || !digest) return false;
    try {
      const nodeCrypto = await import('node:crypto');
      const derived = nodeCrypto.scryptSync(String(input), salt, 64);
      const expected = Buffer.from(digest, 'hex');
      return derived.length === expected.length && nodeCrypto.timingSafeEqual(derived, expected);
    } catch (e) {
      throw new Error('旧版 scrypt 密码在当前环境不可用，请在 Cloudflare 设置 ADMIN_PASSWORD 环境变量');
    }
  }
  return timingSafeHex(bytesToHex(new TextEncoder().encode(String(input))), bytesToHex(new TextEncoder().encode(stored)));
}

function isInternalIp(ip) {
  return !ip || /^(127\.|10\.|192\.168\.|169\.254\.|100\.64\.|0\.|172\.(1[6-9]|2\d|3[01])\.|::1$|fc00:|fd00:|fe80:|unknown)/i.test(ip);
}

function clientIp(request) {
  const fwd = String(request.headers.get('x-forwarded-for') || '');
  const chain = fwd.split(',').map((s) => s.trim()).filter(Boolean);
  let raw = chain.find((ip) => !isInternalIp(ip)) || '';
  if (!raw) raw = String(request.headers.get('x-real-ip') || '').trim();
  raw = raw.replace(/^::ffff:/, '').trim().slice(0, 60);
  return raw && !isInternalIp(raw) ? raw : '未知';
}

function isBrowserVisit(request) {
  const ua = String(request.headers.get('user-agent') || '');
  if (!ua) return false;
  if (/Go-http-client|kube-probe|health.?check|curl\/|wget\/|python-requests|libwww-perl|HeadlessChrome|ApacheBench/i.test(ua)) return false;
  return /Mozilla\//i.test(ua);
}

function tokenFrom(request) {
  const header = request.headers.get('x-auth-token');
  if (header) return String(header);
  const cookie = request.headers.get('cookie') || '';
  const match = cookie.match(/sg_admin=([^;]+)/);
  return match ? match[1] : null;
}

function cleanText(value, maxLength) {
  return String(value == null ? '' : value)
    .replace(/[<>&"'`]/g, '')
    .trim()
    .slice(0, maxLength);
}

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

function normalizeEntries(savedHome) {
  const defaults = clone(DEFAULT_ENTRIES);
  const saved = Array.isArray(savedHome.entries) ? savedHome.entries : null;
  if (!saved || !saved.length) return defaults;
  const byId = {};
  saved.forEach((s) => { if (s && s.id) byId[s.id] = s; });
  return defaults.map((def) => {
    const s = byId[def.id];
    return s ? Object.assign({}, def, s) : def;
  });
}

const ALLOWED_TAGS = new Set([
  'p', 'br', 'strong', 'b', 'em', 'i', 'u', 's', 'span', 'div',
  'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'blockquote', 'img', 'a', 'hr'
]);

const STYLE_PROP_RULES = {
  color: (v) => /^#[0-9a-f]{3,8}$/.test(v) || /^rgba?\([\d\s.,%]+\)$/.test(v) || /^[a-z]{3,20}$/.test(v),
  'font-size': (v) => /^\d+(\.\d+)?(px|em|rem|%)$/.test(v),
  'font-weight': (v) => /^(normal|bold|[1-9]00)$/.test(v),
  'text-align': (v) => /^(left|center|right|justify)$/.test(v),
  'text-decoration': (v) => /^(none|underline|line-through)$/.test(v),
  width: (v) => /^\d+(\.\d+)?(px|em|rem|%)$/.test(v) || v === 'auto',
  height: (v) => /^\d+(\.\d+)?(px|em|rem|%)$/.test(v) || v === 'auto',
  'max-width': (v) => /^\d+(\.\d+)?(px|em|rem|%)$/.test(v),
  'border-radius': (v) => /^\d+(\.\d+)?(px|em|rem|%)$/.test(v),
  display: (v) => /^(block|inline|inline-block)$/.test(v),
  margin: (v) => /^[0-9a-z.%\s-]{1,60}$/.test(v)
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
      if (/^\/(uploads|api\/uploads)\/[a-z0-9-]+\.(png|jpg|jpeg|webp|gif)$/i.test(value)) {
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

async function loadSeed(request, env) {
  let seed = {
    home: { siteTitle: '刀刀发布站', entries: clone(DEFAULT_ENTRIES) },
    logs: [],
    messages: [],
    stats: {},
    visits: [],
    island: clone(DEFAULT_ISLAND),
    adminPassword: DEFAULT_ADMIN_PASSWORD,
    sessions: {},
    loginFails: {},
    recentVisitAt: {}
  };
  // 以仓库内 public/data/state.json 作为首次初始化数据快照，保留已发布内容与留言
  try {
    const resp = await fetch(new URL('/data/state.json', request.url));
    if (resp.ok) {
      const snap = await resp.json();
      if (snap && typeof snap === 'object') {
        if (snap.home && typeof snap.home === 'object') seed.home = snap.home;
        if (Array.isArray(snap.logs)) seed.logs = snap.logs;
        if (Array.isArray(snap.messages)) seed.messages = snap.messages;
      }
    }
  } catch (e) {}
  // 通过 Cloudflare 环境变量 ADMIN_PASSWORD 指定管理员密码（明文或 scrypt$/pbkdf2$ 哈希）
  if (env.ADMIN_PASSWORD) {
    const val = String(env.ADMIN_PASSWORD).trim();
    seed.adminPassword = val.startsWith('scrypt$') || val.startsWith('pbkdf2$')
      ? val
      : await hashPassword(val);
    seed.adminPasswordFromEnv = true;
  }
  return seed;
}

async function loadDb(request, env) {
  let db = null;
  if (env.SG_DB) {
    try {
      db = await env.SG_DB.get(DB_KEY, { type: 'json' });
    } catch (e) {}
  }
  if (!db || typeof db !== 'object') {
    db = await loadSeed(request, env);
    if (env.SG_DB) await env.SG_DB.put(DB_KEY, JSON.stringify(db));
    return db;
  }
  // 补齐新增字段
  if (!db.home || typeof db.home !== 'object') db.home = { siteTitle: '刀刀发布站', entries: clone(DEFAULT_ENTRIES) };
  if (!Array.isArray(db.logs)) db.logs = [];
  if (!Array.isArray(db.messages)) db.messages = [];
  if (!db.stats || typeof db.stats !== 'object') db.stats = {};
  if (!Array.isArray(db.visits)) db.visits = [];
  if (!db.island || typeof db.island !== 'object') db.island = clone(DEFAULT_ISLAND);
  if (!db.adminPassword) db.adminPassword = DEFAULT_ADMIN_PASSWORD;
  // 环境变量 ADMIN_PASSWORD 后补配置时自动生效；后台改密后不再被环境变量覆盖
  if (env.ADMIN_PASSWORD && !db.adminPasswordFromEnv && !db.userPasswordSet) {
    const val = String(env.ADMIN_PASSWORD).trim();
    db.adminPassword = val.startsWith('scrypt$') || val.startsWith('pbkdf2$')
      ? val
      : await hashPassword(val);
    db.adminPasswordFromEnv = true;
  }
  if (!db.sessions || typeof db.sessions !== 'object') db.sessions = {};
  if (!db.loginFails || typeof db.loginFails !== 'object') db.loginFails = {};
  if (!db.recentVisitAt || typeof db.recentVisitAt !== 'object') db.recentVisitAt = {};
  savedSnapshot.set(db, JSON.stringify(db));
  return db;
}

// 仅在数据真正变化时写入 KV，避免只读请求消耗 KV 写配额
const savedSnapshot = new WeakMap();
function saveDb(env, db) {
  if (!env.SG_DB) return Promise.resolve();
  const text = JSON.stringify(db);
  if (savedSnapshot.get(db) === text) return Promise.resolve();
  savedSnapshot.set(db, text);
  return env.SG_DB.put(DB_KEY, text);
}

function islandConfig(db) {
  const saved = db.island || {};
  return {
    brandName: String(saved.brandName || DEFAULT_ISLAND.brandName),
    tagline: String(saved.tagline || DEFAULT_ISLAND.tagline),
    about: Array.isArray(saved.about) ? saved.about : DEFAULT_ISLAND.about,
    handbook: Array.isArray(saved.handbook) ? saved.handbook : DEFAULT_ISLAND.handbook
  };
}

function isAuthed(db, request, env) {
  const token = tokenFrom(request);
  if (!token) return false;
  const expires = db.sessions[token];
  if (!expires) return false;
  if (expires < Date.now()) {
    delete db.sessions[token];
    saveDb(env, db);
    return false;
  }
  return true;
}

function loginLocked(db, ip) {
  const rec = db.loginFails[ip];
  if (!rec) return false;
  if (rec.count >= LOGIN_MAX_FAILS && Date.now() - rec.first < LOGIN_LOCK_MS) return true;
  if (Date.now() - rec.first >= LOGIN_LOCK_MS) { delete db.loginFails[ip]; return false; }
  return false;
}

function recordLoginFail(db, ip) {
  const rec = db.loginFails[ip];
  if (!rec || Date.now() - rec.first >= LOGIN_LOCK_MS) db.loginFails[ip] = { count: 1, first: Date.now() };
  else rec.count += 1;
}

function clearLoginFails(db, ip) {
  delete db.loginFails[ip];
}

function createToken(db) {
  const token = bytesToHex(crypto.getRandomValues(new Uint8Array(24)));
  // 每次登录成功仅保留一个有效会话
  db.sessions = { [token]: Date.now() + SESSION_TTL };
  return token;
}

function regionOf(request, ip) {
  const cf = request.cf || {};
  const parts = [cf.countryName, cf.regionName, cf.city].filter(Boolean);
  if (parts.length) return parts.join(' ');
  if (ip === '未知') return '未知地区';
  if (isInternalIp(ip)) return '本地/内网';
  return '未知地区';
}

function recordVisit(db, request) {
  if (!isBrowserVisit(request)) return false;
  const ip = clientIp(request);
  const now = Date.now();
  if (ip !== '未知') {
    const last = db.recentVisitAt[ip] || 0;
    if (now - last < VISIT_DEDUPE_MS) return false;
    db.recentVisitAt[ip] = now;
  }
  const day = todayKey();
  db.stats[day] = (db.stats[day] || 0) + 1;
  db.visits.unshift({ id: uid(), ip, region: regionOf(request, ip), time: now });
  if (db.visits.length > VISITS_LIMIT) db.visits.length = VISITS_LIMIT;
  return true;
}

async function readBody(request) {
  try {
    const text = await request.text();
    if (!text) return {};
    if (text.length > 8 * 1024 * 1024) throw new Error('请求体过大');
    return JSON.parse(text);
  } catch (e) {
    throw new Error('请求格式错误');
  }
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const p = url.pathname;
  const m = request.method;

  if (!env.SG_DB) {
    return json(503, { ok: false, error: '后台存储未配置：请在 Cloudflare 绑定名为 SG_DB 的 KV namespace' });
  }

  try {
    const db = await loadDb(request, env);
    const authed = () => isAuthed(db, request, env);
    const requireAuth = () => authed() ? null : json(401, { ok: false, error: '请先登录管理后台' });

    // 管理员登录（含失败限流）
    if (p === '/api/login' && m === 'POST') {
      const ip = clientIp(request);
      if (loginLocked(db, ip)) return json(429, { ok: false, error: '尝试次数过多，请 5 分钟后再试' });
      const body = await readBody(request);
      if (await verifyPassword(body.password, db.adminPassword)) {
        clearLoginFails(db, ip);
        const token = createToken(db);
        await saveDb(env, db);
        return json(200, { ok: true, token });
      }
      recordLoginFail(db, ip);
      await saveDb(env, db);
      return json(401, { ok: false, error: '密码不正确' });
    }

    if (p === '/api/verify' && m === 'GET') {
      const result = json(200, { ok: true, authed: authed() });
      await saveDb(env, db);
      return result;
    }

    if (p === '/api/logout' && m === 'POST') {
      const currentToken = tokenFrom(request);
      if (currentToken) delete db.sessions[currentToken];
      await saveDb(env, db);
      return json(200, { ok: true });
    }

    if (p === '/api/stats' && m === 'GET') {
      const denied = requireAuth(); if (denied) return denied;
      return json(200, { ok: true, stats: db.stats || {}, today: todayKey() });
    }

    if (p === '/api/visits' && m === 'GET') {
      const denied = requireAuth(); if (denied) return denied;
      const visits = Array.isArray(db.visits) ? db.visits.slice(0, 10) : [];
      return json(200, {
        ok: true,
        visits: visits.map((v) => ({ ip: v.ip, region: v.region, time: v.time }))
      });
    }

    // 一次性获取公开数据（首页浏览器访问时顺带记入访问统计）
    if (p === '/api/state' && m === 'GET') {
      if (recordVisit(db, request)) await saveDb(env, db);
      return json(200, {
        ok: true,
        home: db.home,
        logs: db.logs,
        messages: db.messages.filter((item) => item.public).map(publicMessage)
      });
    }

    if (p === '/api/island') {
      if (m === 'GET') return json(200, { ok: true, island: islandConfig(db) });
      if (m === 'PUT') {
        const denied = requireAuth(); if (denied) return denied;
        const body = await readBody(request);
        const input = body && body.island && typeof body.island === 'object' ? body.island : {};
        const current = islandConfig(db);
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
        await saveDb(env, db);
        return json(200, { ok: true, island: islandConfig(db) });
      }
    }

    if (p === '/api/home') {
      if (m === 'GET') return json(200, { ok: true, home: db.home });
      if (m === 'PUT') {
        const denied = requireAuth(); if (denied) return denied;
        const body = await readBody(request);
        if (!body || typeof body !== 'object') return json(400, { ok: false, error: '参数错误' });
        if (Array.isArray(body.entries)) {
          body.entries = normalizeEntries({ entries: body.entries }).map((item) => ({
            ...item,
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
          }));
        }
        db.home = Object.assign({}, db.home, body);
        await saveDb(env, db);
        return json(200, { ok: true, home: db.home });
      }
    }

    if (p === '/api/logs') {
      if (m === 'GET') return json(200, { ok: true, logs: db.logs });
      if (m === 'POST') {
        const denied = requireAuth(); if (denied) return denied;
        const body = await readBody(request);
        const contentHtml = sanitizeRichHtml(body.content);
        if (!htmlToText(contentHtml) && !/<img\b/i.test(contentHtml)) {
          return json(400, { ok: false, error: '日志内容不能为空' });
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
        await saveDb(env, db);
        return json(200, { ok: true, log });
      }
    }

    const logMatch = p.match(/^\/api\/logs\/([^/]+)$/);
    if (logMatch) {
      const denied = requireAuth(); if (denied) return denied;
      const id = decodeURIComponent(logMatch[1]);
      const index = db.logs.findIndex((item) => item.id === id);
      if (index < 0) return json(404, { ok: false, error: '日志不存在' });
      if (m === 'PUT') {
        const body = await readBody(request);
        const current = db.logs[index];
        const nextContent = body.content !== undefined ? sanitizeRichHtml(body.content) : current.content;
        if (!htmlToText(nextContent) && !/<img\b/i.test(nextContent)) {
          return json(400, { ok: false, error: '日志内容不能为空' });
        }
        db.logs[index] = {
          ...current,
          title: String(body.title !== undefined ? body.title : current.title).trim().slice(0, 200),
          date: String(body.date !== undefined ? body.date : current.date).slice(0, 20),
          content: nextContent,
          format: body.content !== undefined ? 'html' : (current.format || 'text'),
          updatedAt: Date.now()
        };
        await saveDb(env, db);
        return json(200, { ok: true, log: db.logs[index] });
      }
      if (m === 'DELETE') {
        db.logs.splice(index, 1);
        await saveDb(env, db);
        return json(200, { ok: true });
      }
    }

    if (p === '/api/messages') {
      if (m === 'GET') {
        return json(200, { ok: true, messages: db.messages.filter((item) => item.public).map(publicMessage) });
      }
      if (m === 'POST') {
        const body = await readBody(request);
        const username = String(body.username || '').trim().slice(0, 40) || '匿名玩家';
        const content = String(body.content || '').trim().slice(0, 3000);
        if (!content) return json(400, { ok: false, error: '留言内容不能为空' });
        const message = {
          id: uid(),
          username,
          content,
          createdAt: Date.now(),
          ip: clientIp(request),
          public: false,
          reply: '',
          repliedAt: null
        };
        db.messages.unshift(message);
        await saveDb(env, db);
        return json(200, { ok: true, message });
      }
    }

    if (p === '/api/messages/all' && m === 'GET') {
      const denied = requireAuth(); if (denied) return denied;
      return json(200, { ok: true, messages: db.messages });
    }

    const msgAction = p.match(/^\/api\/messages\/([^/]+)\/(reply|public)$/);
    if (msgAction) {
      const denied = requireAuth(); if (denied) return denied;
      const id = decodeURIComponent(msgAction[1]);
      const action = msgAction[2];
      const item = db.messages.find((x) => x.id === id);
      if (!item) return json(404, { ok: false, error: '留言不存在' });
      const body = await readBody(request);
      if (action === 'reply') {
        item.reply = String(body.reply || '').trim().slice(0, 3000);
        item.repliedAt = item.reply ? Date.now() : null;
      } else {
        item.public = Boolean(body.public);
      }
      await saveDb(env, db);
      return json(200, { ok: true, message: item });
    }

    const msgDelete = p.match(/^\/api\/messages\/([^/]+)$/);
    if (msgDelete && m === 'DELETE') {
      const denied = requireAuth(); if (denied) return denied;
      const id = decodeURIComponent(msgDelete[1]);
      const index = db.messages.findIndex((x) => x.id === id);
      if (index < 0) return json(404, { ok: false, error: '留言不存在' });
      db.messages.splice(index, 1);
      await saveDb(env, db);
      return json(200, { ok: true });
    }

    // 图片上传：Pages 无法写静态目录，转存到 KV 并由 /uploads/<name> 提供
    if (p === '/api/upload' && m === 'POST') {
      const denied = requireAuth(); if (denied) return denied;
      const body = await readBody(request);
      const match = String(body.data || '').match(/^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=\s]+)$/);
      if (!match) return json(400, { ok: false, error: '只支持 PNG、JPG、WebP、GIF 图片' });
      const extMap = { png: 'png', jpeg: 'jpg', jpg: 'jpg', webp: 'webp', gif: 'gif' };
      const b64 = match[2].replace(/\s/g, '');
      if (b64.length > 4 * 1024 * 1024 * 1.4) return json(413, { ok: false, error: '图片不能超过 4MB' });
      const fileName = uid() + '.' + extMap[match[1].toLowerCase()];
      await env.SG_DB.put('upload:' + fileName, b64);
      return json(200, { ok: true, url: '/uploads/' + fileName });
    }

    // 修改管理员密码（PBKDF2 哈希，改密后仅保留当前会话）
    if (p === '/api/password' && m === 'PUT') {
      const denied = requireAuth(); if (denied) return denied;
      const body = await readBody(request);
      const newPassword = String(body.password || '').trim();
      if (newPassword.length < 4) return json(400, { ok: false, error: '密码至少 4 位' });
      db.adminPassword = await hashPassword(newPassword);
      db.adminPasswordFromEnv = false;
      db.userPasswordSet = true;
      const currentToken = tokenFrom(request);
      db.sessions = currentToken ? { [currentToken]: Date.now() + SESSION_TTL } : {};
      await saveDb(env, db);
      return json(200, { ok: true });
    }

    return json(404, { ok: false, error: '接口不存在' });
  } catch (e) {
    const msg = e && e.message ? e.message : '服务器内部错误';
    if (msg === '请求格式错误' || msg === '请求体过大' || msg.includes('scrypt')) {
      return json(400, { ok: false, error: msg });
    }
    return json(500, { ok: false, error: '服务器内部错误：' + msg.slice(0, 120) });
  }
}
