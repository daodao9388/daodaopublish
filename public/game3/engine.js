// ==========================================================
// 战国梭哈 · 规则引擎（纯逻辑，可单独在 Node 中测试）
// 经典五张牌梭哈 Five-Card Stud：底牌一张、明牌四张，四轮下注
// ==========================================================

const SUIT_LIST = [
  { s: 's', sym: '♠', color: 'black', order: 3, name: '黑桃' },
  { s: 'h', sym: '♥', color: 'red', order: 2, name: '红心' },
  { s: 'd', sym: '♦', color: 'red', order: 1, name: '方片' },
  { s: 'c', sym: '♣', color: 'black', order: 0, name: '梅花' }
];
const SUIT_MAP = {};
SUIT_LIST.forEach(x => { SUIT_MAP[x.s] = x; });
const RANK_LABEL = { 2: '2', 3: '3', 4: '4', 5: '5', 6: '6', 7: '7', 8: '8', 9: '9', 10: '10', 11: 'J', 12: 'Q', 13: 'K', 14: 'A' };
const CAT_NAMES = ['高牌', '一对', '两对', '三条', '顺子', '同花', '满堂红', '四条', '同花顺'];

function makeDeck() {
  const deck = [];
  for (const suit of SUIT_LIST) {
    for (let r = 2; r <= 14; r++) deck.push({ r, s: suit.s });
  }
  return deck;
}
const FULL_DECK = makeDeck();

function shuffle(arr, rng) {
  rng = rng || Math.random;
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
  }
  return arr;
}

function cardKey(c) { return c.r + c.s; }

function cardLabel(c) { return RANK_LABEL[c.r] + SUIT_MAP[c.s].sym; }

// 评估 1~5 张牌；满 5 张时给出完整牌型，不足 5 张时给出当前成牌（用于先手判定与牌力提示）
function evaluate(cards) {
  const n = cards.length;
  const ranks = cards.map(c => c.r).sort((a, b) => b - a);
  const counts = {};
  for (const r of ranks) counts[r] = (counts[r] || 0) + 1;
  const groups = Object.keys(counts).map(r => ({ r: +r, c: counts[r] }))
    .sort((a, b) => (b.c - a.c) || (b.r - a.r));
  const kickers = groups.slice(1).map(g => g.r);

  if (n === 5) {
    const flush = cards.every(c => c.s === cards[0].s);
    const uniq = [...new Set(ranks)];
    let straight = false, straightHigh = 0;
    if (uniq.length === 5) {
      if (uniq[0] - uniq[4] === 4) { straight = true; straightHigh = uniq[0]; }
      else if (uniq[0] === 14 && uniq[1] === 5 && uniq[4] === 2) { straight = true; straightHigh = 5; }
    }
    if (straight && flush) {
      return { cat: 8, name: straightHigh === 14 ? '皇家同花顺' : '同花顺', tie: [straightHigh] };
    }
    if (groups[0].c === 4) return { cat: 7, name: '四条', tie: [groups[0].r, groups[1].r] };
    if (groups[0].c === 3 && groups[1] && groups[1].c === 2) return { cat: 6, name: '满堂红', tie: [groups[0].r, groups[1].r] };
    if (flush) return { cat: 5, name: '同花', tie: ranks };
    if (straight) return { cat: 4, name: '顺子', tie: [straightHigh] };
    if (groups[0].c === 3) return { cat: 3, name: '三条', tie: [groups[0].r, ...kickers] };
    if (groups[0].c === 2 && groups[1] && groups[1].c === 2) {
      const p = [groups[0].r, groups[1].r].sort((a, b) => b - a);
      return { cat: 2, name: '两对', tie: [p[0], p[1], groups[2].r] };
    }
    if (groups[0].c === 2) return { cat: 1, name: '一对', tie: [groups[0].r, ...kickers] };
    return { cat: 0, name: '高牌', tie: ranks };
  }

  if (groups[0].c === 4) return { cat: 7, name: '四条', tie: [groups[0].r, groups[1].r] };
  if (groups[0].c === 3) return { cat: 3, name: '三条', tie: [groups[0].r, ...kickers] };
  if (groups[0].c === 2 && groups[1] && groups[1].c === 2) {
    const p = [groups[0].r, groups[1].r].sort((a, b) => b - a);
    return { cat: 2, name: '两对', tie: p };
  }
  if (groups[0].c === 2) return { cat: 1, name: '一对', tie: [groups[0].r, ...kickers] };
  return { cat: 0, name: CAT_NAMES[0], tie: ranks };
}

function compareEval(a, b) {
  if (a.cat !== b.cat) return a.cat > b.cat ? 1 : -1;
  const n = Math.max(a.tie.length, b.tie.length);
  for (let i = 0; i < n; i++) {
    const x = a.tie[i] || 0, y = b.tie[i] || 0;
    if (x !== y) return x > y ? 1 : -1;
  }
  return 0;
}

// 边池拆分：贡献不同的全押情形下，按投入额分层计算底池与可分配者
function buildPots(players) {
  const levels = [...new Set(players.filter(p => p.totalBet > 0).map(p => p.totalBet))].sort((a, b) => a - b);
  let prev = 0;
  const pots = [];
  for (const lv of levels) {
    let amount = 0;
    const eligible = [];
    for (const p of players) {
      amount += Math.max(0, Math.min(p.totalBet, lv) - prev);
      if (!p.folded && p.totalBet >= lv) eligible.push(p);
    }
    if (amount > 0 && eligible.length > 0) pots.push({ amount, eligible });
    prev = lv;
  }
  return pots;
}

// 蒙特卡洛胜率估算：只使用自己手牌与所有明牌（不窥看他人底牌）
function estimateEquity(own, oppUps, iters, rng) {
  iters = iters || 150;
  rng = rng || Math.random;
  const known = new Set();
  for (const c of own) known.add(cardKey(c));
  for (const arr of oppUps) for (const c of arr) known.add(cardKey(c));
  const pool = FULL_DECK.filter(c => !known.has(cardKey(c)));
  const ownNeed = 5 - own.length;
  const oppNeeds = oppUps.map(a => 5 - a.length);
  const totalNeed = ownNeed + oppNeeds.reduce((a, b) => a + b, 0);
  if (totalNeed > pool.length) return 0.5;
  let score = 0;
  for (let it = 0; it < iters; it++) {
    for (let k = 0; k < totalNeed; k++) {
      const j = k + Math.floor(rng() * (pool.length - k));
      const t = pool[k]; pool[k] = pool[j]; pool[j] = t;
    }
    let idx = 0;
    const ownAll = own.concat(pool.slice(idx, idx + ownNeed));
    idx += ownNeed;
    const ownEv = evaluate(ownAll);
    let lost = false, tied = 1;
    for (let o = 0; o < oppUps.length; o++) {
      const hand = oppUps[o].concat(pool.slice(idx, idx + oppNeeds[o]));
      idx += oppNeeds[o];
      const cmp = compareEval(evaluate(hand), ownEv);
      if (cmp > 0) { lost = true; break; }
      if (cmp === 0) tied++;
    }
    if (!lost) score += 1 / tied;
  }
  return score / iters;
}

// AI 决策：基于胜率、底池赔率、人物性格（侵略性 / 谨慎 / 诈唬）
function decideAI(o) {
  const rng = o.rng || Math.random;
  const persona = o.persona;
  const rawCall = Math.max(0, o.currentBet - o.betRound);
  const callAmt = Math.min(rawCall, o.chips);
  let eq = estimateEquity(o.own, o.oppUps, 150, rng);
  eq += (rng() - 0.5) * 0.07;
  eq = Math.max(0, Math.min(1, eq));
  const potOdds = callAmt > 0 ? callAmt / (o.pot + callAmt) : 0;
  const aggr = persona.aggr, tight = persona.tight, bluff = persona.bluff;
  const canRaise = o.raises < o.maxRaises && o.canOthersAct;
  const numOpp = Math.max(1, o.oppUps.length);
  const fairShare = 1 / (numOpp + 1);
  const raiseGate = fairShare + 0.15 - aggr * 0.10 + tight * 0.05;
  const raiseChance = 0.45 + aggr * 0.45 - tight * 0.25;

  let raiseAmt = null;
  if (canRaise) {
    const prefs = [...new Set((persona.raiseSizes || [100, 200]).concat([100, 200, 500, 1000]))];
    if (persona.bigBet) {
      // 勇将：资金允许时优先砸 500 / 1000 的大注
      const big = prefs.filter((a) => a >= 500 && o.chips >= rawCall + a);
      if (big.length) {
        const lo = big[0], hi = big[big.length - 1];
        if (hi !== lo && rng() < 0.12 + aggr * 0.42) raiseAmt = hi;
        else raiseAmt = lo;
      }
    }
    if (raiseAmt == null) {
      for (const a of prefs) {
        if (o.chips >= rawCall + a) { raiseAmt = a; break; }
      }
    }
  }

  if (canRaise && eq > raiseGate && rng() < raiseChance) {
    if (raiseAmt != null) return { type: o.currentBet === 0 ? 'bet' : 'raise', amount: raiseAmt };
    if (o.chips > rawCall && eq > 0.82) return { type: 'allin' };
  }
  if (canRaise && rawCall === 0 && eq < 0.36 && rng() < bluff * 0.22) {
    if (raiseAmt != null && raiseAmt <= 200) return { type: 'bet', amount: raiseAmt };
  }
  if (rawCall <= 0) return { type: 'check' };

  const margin = 0.02 + tight * 0.07 - aggr * 0.03;
  if (o.chips <= rawCall) {
    if (eq >= potOdds + 0.02 || (o.chips <= 200 && eq > 0.30)) return { type: 'allin' };
    return { type: 'fold' };
  }
  if (eq >= potOdds + margin) return { type: 'call' };
  if (callAmt <= 100 && eq >= 0.30) return { type: 'call' };
  return { type: 'fold' };
}

// ----------------------------------------------------------
// 一局牌的状态机
// ----------------------------------------------------------
class StudGame {
  constructor(players, dealerIdx, opts) {
    opts = opts || {};
    this.ante = opts.ante != null ? opts.ante : 100;
    this.maxRaises = opts.maxRaises != null ? opts.maxRaises : 4;
    this.players = players.map((p, i) => ({
      idx: i, key: p.key, charId: p.charId, name: p.name,
      isHuman: !!p.isHuman, isBartender: !!p.isBartender,
      chips: p.chips, startChips: p.chips,
      cards: [], folded: false, allIn: false, betRound: 0, totalBet: 0,
      hasActed: false, lastAction: null
    }));
    this.dealerIdx = dealerIdx % this.players.length;
    this.deck = [];
    this.pot = 0;
    this.street = 0;          // 0..3，对应第 1..4 轮下注
    this.currentBet = 0;
    this.raises = 0;
    this.actorIdx = null;
    this.stage = 'idle';      // idle | betting | betweenStreets | foldWin | showdown | finished
    this.log = [];
  }

  orderFrom(startIdx) {
    const n = this.players.length, arr = [];
    for (let i = 0; i < n; i++) arr.push(this.players[(startIdx % n + n + i) % n]);
    return arr;
  }
  drawCard(hidden) {
    const c = this.deck.pop();
    return { r: c.r, s: c.s, hidden: !!hidden };
  }
  upCards(p) { return p.cards.filter(c => !c.hidden); }
  activeNonFolded() { return this.players.filter(p => !p.folded); }
  canActPlayers() { return this.players.filter(p => !p.folded && !p.allIn); }

  startHand() {
    this.deck = shuffle(makeDeck());
    // 1. 缴纳底注
    for (const p of this.players) {
      const a = Math.min(this.ante, p.chips);
      p.chips -= a; p.totalBet += a; this.pot += a;
      if (p.chips === 0) { p.allIn = true; }
    }
    // 2. 发底牌（暗）一张，明牌一张，从庄家左手边开始
    const order = this.orderFrom(this.dealerIdx + 1);
    for (const p of order) p.cards.push(this.drawCard(true));
    for (const p of order) p.cards.push(this.drawCard(false));
    this.street = 0;
    this.beginBettingRound();
    return this;
  }

  beginBettingRound() {
    this.currentBet = 0;
    this.raises = 0;
    for (const p of this.players) { p.betRound = 0; p.hasActed = false; if (!p.folded && !p.allIn) p.lastAction = null; }
    const active = this.activeNonFolded();
    const canAct = this.canActPlayers();
    if (active.length <= 1 || canAct.length === 0 ||
        (canAct.length === 1 && canAct[0].betRound >= this.currentBet && canAct[0].hasActed)) {
      this.endBettingRound();
      return;
    }
    this.actorIdx = this.firstActorIdx();
    if (this.actorIdx == null) { this.endBettingRound(); return; }
    this.stage = 'betting';
  }

  // 第一轮由最大明牌者先说话；其后由明牌牌力最强者先说话
  firstActorIdx() {
    const n = this.players.length;
    let best = null, bestEv = null, bestSuit = -1;
    for (let k = 0; k < n; k++) {
      const i = (this.dealerIdx + 1 + k) % n;
      const p = this.players[i];
      if (p.folded || p.allIn) continue;
      const ups = this.upCards(p);
      const ev = evaluate(ups);
      let suitTie = 0;
      if (ups.length) {
        const topRank = Math.max(...ups.map(c => c.r));
        suitTie = Math.max(...ups.filter(c => c.r === topRank).map(c => SUIT_MAP[c.s].order));
      }
      let better = false;
      if (!best) better = true;
      else {
        const cmp = compareEval(ev, bestEv);
        if (cmp > 0 || (cmp === 0 && suitTie > bestSuit)) better = true;
      }
      if (better) { best = p; bestEv = ev; bestSuit = suitTie; }
    }
    return best ? best.idx : null;
  }

  currentActor() {
    if (this.stage !== 'betting' || this.actorIdx == null) return null;
    return this.players[this.actorIdx];
  }

  pay(p, amount) {
    p.chips -= amount;
    p.betRound += amount;
    p.totalBet += amount;
    this.pot += amount;
  }

  act(p, action) {
    const rawCall = Math.max(0, this.currentBet - p.betRound);
    if (action.type === 'fold') {
      p.folded = true;
      p.lastAction = { type: 'fold' };
    } else if (action.type === 'check') {
      p.lastAction = { type: 'check' };
    } else if (action.type === 'call') {
      const paid = Math.min(rawCall, p.chips);
      this.pay(p, paid);
      if (p.chips === 0) p.allIn = true;
      p.lastAction = { type: 'call', amount: paid, allIn: p.chips === 0 };
    } else if (action.type === 'bet' || action.type === 'raise') {
      const amt = action.amount || 100;
      const target = this.currentBet + amt;
      const paid = Math.min(target - p.betRound, p.chips);
      this.pay(p, paid);
      if (p.chips === 0) p.allIn = true;
      if (p.betRound > this.currentBet) {
        this.currentBet = p.betRound;
        this.raises++;
        for (const q of this.players) {
          if (q !== p && !q.folded && !q.allIn) q.hasActed = false;
        }
      }
      p.lastAction = { type: action.type, amount: amt, paid, newBet: p.betRound, allIn: p.chips === 0 };
    } else if (action.type === 'allin') {
      const paid = p.chips;
      this.pay(p, paid);
      p.allIn = true;
      if (p.betRound > this.currentBet) {
        this.currentBet = p.betRound;
        this.raises++;
        for (const q of this.players) {
          if (q !== p && !q.folded && !q.allIn) q.hasActed = false;
        }
      }
      p.lastAction = { type: 'allin', amount: paid, newBet: p.betRound };
    }
    p.hasActed = true;

    if (this.activeNonFolded().length <= 1) {
      this.stage = 'foldWin';
      this.actorIdx = null;
      return;
    }
    this.advanceActor();
  }

  advanceActor() {
    const n = this.players.length;
    const canAct = this.canActPlayers();
    if (canAct.length === 0) { this.endBettingRound(); return; }
    if (canAct.length === 1 && canAct[0].betRound >= this.currentBet && canAct[0].hasActed) {
      this.endBettingRound(); return;
    }
    for (let k = 1; k <= n; k++) {
      const i = (this.actorIdx + k) % n;
      const p = this.players[i];
      if (p.folded || p.allIn) continue;
      if (!p.hasActed || p.betRound < this.currentBet) { this.actorIdx = i; return; }
    }
    this.endBettingRound();
  }

  endBettingRound() {
    this.actorIdx = null;
    const active = this.activeNonFolded();
    if (active.length <= 1) { this.stage = 'foldWin'; return; }
    if (this.street >= 3) { this.stage = 'showdown'; return; }
    this.stage = 'betweenStreets';
  }

  // 发下一张明牌；若已无人可下注，会直接进入下一街或摊牌
  dealNextStreet() {
    if (this.stage !== 'betweenStreets') return;
    this.street++;
    const order = this.orderFrom(this.dealerIdx + 1);
    for (const p of order) if (!p.folded) p.cards.push(this.drawCard(false));
    this.beginBettingRound();
  }

  // 其余人皆弃牌，胜者直接收取底池
  settleFoldWin() {
    const w = this.activeNonFolded()[0];
    const amount = this.pot;
    if (w) w.chips += amount;
    this.pot = 0;
    this.stage = 'finished';
    return {
      type: 'foldWin', pot: amount, winners: w ? [w.idx] : [],
      handNames: {}, payouts: this.players.map(p => (p === w ? amount : 0)),
      results: this.players.map(p => ({
        idx: p.idx, key: p.key, charId: p.charId, chips: p.startChips, finalChips: p.chips,
        delta: p.chips - p.startChips, folded: p.folded
      }))
    };
  }

  // 摊牌：亮出底牌，按牌型分池
  showdown() {
    for (const p of this.players) for (const c of p.cards) c.hidden = false;
    const evals = {};
    for (const p of this.players) if (!p.folded && p.cards.length === 5) evals[p.idx] = evaluate(p.cards);
    const pots = buildPots(this.players);
    const payouts = this.players.map(() => 0);
    const potResults = [];
    for (const pot of pots) {
      let bestEv = null;
      let winners = [];
      for (const p of pot.eligible) {
        const ev = evals[p.idx];
        if (!ev) continue;
        if (!bestEv || compareEval(ev, bestEv) > 0) { bestEv = ev; winners = [p]; }
        else if (compareEval(ev, bestEv) === 0) winners.push(p);
      }
      if (!winners.length) continue;
      const share = Math.floor(pot.amount / winners.length);
      let rem = pot.amount - share * winners.length;
      // 余数筹码由庄家左手边起依次分配
      const ordered = this.orderFrom(this.dealerIdx + 1).filter(p => winners.includes(p));
      ordered.forEach((p, i) => {
        const amt = share + (i < rem ? 1 : 0);
        p.chips += amt;
        payouts[p.idx] += amt;
      });
      potResults.push({ amount: pot.amount, winners: ordered.map(p => p.idx), handName: bestEv ? bestEv.name : '' });
    }
    this.pot = 0;
    this.stage = 'finished';
    return {
      type: 'showdown', potResults, payouts,
      handNames: Object.fromEntries(Object.entries(evals).map(([k, v]) => [k, v.name])),
      results: this.players.map(p => ({
        idx: p.idx, key: p.key, charId: p.charId, chips: p.startChips, finalChips: p.chips,
        delta: p.chips - p.startChips, folded: p.folded
      }))
    };
  }
}

if (typeof module !== 'undefined') {
  module.exports = {
    SUIT_LIST, SUIT_MAP, RANK_LABEL, CAT_NAMES, FULL_DECK,
    makeDeck, shuffle, cardKey, cardLabel, evaluate, compareEval, buildPots,
    estimateEquity, decideAI, StudGame
  };
}
