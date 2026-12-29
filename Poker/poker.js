const $ = id => document.getElementById(id);
const all = selector => document.querySelectorAll(selector);
const KEY = "pokerArena";
const BB = 20;
const defaults = () => ({ credits: 1000, elo: 1200, log: [{ t: Date.now(), e: 1200 }], hands: 0, won: 0, good: 0, decisions: 0, bots: 3, best: 0, history: [] });
const roster = [
  { name: "IceColdKira", style: "tight", elo: 1340 },
  { name: "NightOwlPro", style: "aggro", elo: 1275 },
  { name: "SilentRiver", style: "balanced", elo: 1220 },
  { name: "QuantumBluff", style: "aggro", elo: 1180 },
  { name: "VoidWalker", style: "balanced", elo: 1410 }
];
const styles = {
  tight: { margin: 1.15, raise: 1.7, bluff: 0.03 },
  balanced: { margin: 1, raise: 1.45, bluff: 0.07 },
  aggro: { margin: 0.85, raise: 1.2, bluff: 0.16 }
};
const names = ["High Card", "Pair", "Two Pair", "Three of a Kind", "Straight", "Flush", "Full House", "Four of a Kind", "Straight Flush"];
const seatMap = { 2: [0, 3], 3: [0, 2, 4], 4: [0, 2, 3, 4], 5: [0, 1, 2, 4, 5], 6: [0, 1, 2, 3, 4, 5] };
const spots = [[50, 85], [12, 68], [12, 29], [50, 12], [88, 29], [88, 68]];
const spans = { All: Infinity, "6m": 182, "30d": 30, "7d": 7, "1d": 1 };

let save = defaults();
try {
  save = { ...save, ...JSON.parse(localStorage.getItem(KEY)) };
} catch {}
const sessionElo = save.elo;
let players = [];
let board = [];
let deck = [];
let chat = [];
let dealer = 0;
let turn = 0;
let actor = -1;
let currentBet = 0;
let minRaise = BB;
let over = true;
let timer;
let tab = "history";
let range = "All";
let handNo = save.hands;

function store() {
  if (players[0]) save.credits = players[0].stack;
  try {
    localStorage.setItem(KEY, JSON.stringify(save));
  } catch {}
}

function say(text) {
  chat.unshift(text);
  chat = chat.slice(0, 40);
  $("status").textContent = text;
}

const newDeck = () => Array.from({ length: 52 }, (_, i) => ({ r: 2 + Math.floor(i / 4), s: i % 4 }));
const draw = cards => cards.splice(Math.floor(Math.random() * cards.length), 1)[0];
const pot = () => players.reduce((sum, p) => sum + p.total, 0);
const alive = () => players.filter(p => !p.folded);

function score5(cards) {
  const count = {};
  cards.forEach(c => count[c.r] = (count[c.r] || 0) + 1);
  const ranks = Object.keys(count).map(Number).sort((a, b) => count[b] - count[a] || b - a);
  const flush = cards.every(c => c.s === cards[0].s);
  const wheel = ranks.join() === "14,5,4,3,2";
  const straight = ranks.length === 5 && (wheel || ranks[0] - ranks[4] === 4);
  const first = count[ranks[0]];
  const second = count[ranks[1]];
  const category = straight && flush ? 8 : first === 4 ? 7 : first === 3 && second === 2 ? 6 : flush ? 5 : straight ? 4 : first === 3 ? 3 : first === 2 && second === 2 ? 2 : first === 2 ? 1 : 0;
  const key = straight ? [wheel ? 5 : ranks[0]] : ranks;
  return [category, 0, 1, 2, 3, 4].reduce((value, x, i) => i ? value * 15 + (key[x] || 0) : x, 0);
}

function best(cards, start = 0, chosen = []) {
  if (chosen.length === 5) return score5(chosen);
  let top = 0;
  for (let i = start; i <= cards.length - 5 + chosen.length; i++) {
    top = Math.max(top, best(cards, i + 1, [...chosen, cards[i]]));
  }
  return top;
}

function handName(score) {
  const category = Math.floor(score / 15 ** 5);
  return category === 8 && Math.floor(score / 15 ** 4) % 15 === 14 ? "Royal Flush" : names[category];
}

function equity(hole, opponents, runs = 120) {
  const known = [...hole, ...board];
  const rest = newDeck().filter(c => !known.some(k => k.r === c.r && k.s === c.s));
  let points = 0;
  for (let run = 0; run < runs; run++) {
    const cards = [...rest];
    const table = [...board];
    while (table.length < 5) table.push(draw(cards));
    const mine = best([...hole, ...table]);
    let top = 0;
    for (let i = 0; i < opponents; i++) top = Math.max(top, best([draw(cards), draw(cards), ...table]));
    points += mine > top ? 1 : mine === top ? 0.5 : 0;
  }
  return points / runs;
}

function newTable() {
  clearTimeout(timer);
  const make = (p, human) => ({ ...p, human, stack: 1000, cards: [], bet: 0, total: 0, folded: true, note: "" });
  players = [make({ name: "You", elo: save.elo }, true), ...roster.slice(0, save.bots).map(p => make(p, false))];
  players[0].stack = save.credits;
  dealer = Math.floor(Math.random() * players.length);
  board = [];
  chat = [];
  over = true;
  startHand();
}

function pay(p, amount) {
  const chips = Math.min(amount, p.stack);
  p.stack -= chips;
  p.bet += chips;
  p.total += chips;
  p.allin = p.stack === 0;
}

function startHand() {
  if (players[0].stack <= 0) return render();
  players.forEach(p => {
    if (!p.human && p.stack < BB) {
      p.stack = 1000;
      say(`${p.name} busts and rebuys for 1000.`);
    }
    Object.assign(p, { start: p.stack, bet: 0, total: 0, folded: false, allin: false, acted: false, note: "" });
  });
  deck = newDeck();
  players.forEach(p => p.cards = [draw(deck), draw(deck)]);
  board = [];
  over = false;
  handNo++;
  const n = players.length;
  dealer = (dealer + 1) % n;
  const small = n === 2 ? dealer : (dealer + 1) % n;
  turn = (small + 1) % n;
  pay(players[small], BB / 2);
  pay(players[turn], BB);
  players[small].note = "Small blind";
  players[turn].note = "Big blind";
  currentBet = BB;
  minRaise = BB;
  say("New hand. Blinds 10/20 posted.");
  store();
  advance();
}

function advance() {
  clearTimeout(timer);
  actor = -1;
  if (alive().length === 1) return showdown();
  const needs = p => !p.folded && !p.allin && (!p.acted || p.bet < currentBet);
  const able = alive().filter(p => !p.allin);
  if (!players.some(needs) || (able.length < 2 && able.every(p => p.bet >= currentBet))) {
    render();
    timer = setTimeout(nextStreet, 900);
    return;
  }
  for (let i = 1; i <= players.length; i++) {
    const index = (turn + i) % players.length;
    if (needs(players[index])) {
      actor = index;
      break;
    }
  }
  render();
  if (!players[actor].human) timer = setTimeout(botAct, 900);
}

const canRaise = p => !p.acted && p.stack > currentBet - p.bet && alive().some(o => o !== p && !o.allin);
const minTo = p => Math.min(currentBet + minRaise, p.bet + p.stack);

function act(type, to) {
  const p = players[actor];
  const toCall = currentBet - p.bet;
  if (type === "fold") {
    p.folded = true;
    p.note = "Fold";
  } else if (type === "call") {
    pay(p, toCall);
    p.note = toCall ? `Call ${Math.min(toCall, p.total)}` : "Check";
  } else {
    const verb = currentBet ? "Raise to" : "Bet";
    pay(p, to - p.bet);
    if (p.bet - currentBet >= minRaise) {
      minRaise = p.bet - currentBet;
      players.forEach(o => o.acted = false);
    }
    currentBet = Math.max(currentBet, p.bet);
    p.note = `${verb} ${p.bet}`;
  }
  if (p.allin) p.note += " (all in)";
  p.acted = true;
  turn = actor;
  actor = -1;
  say(`${p.name}: ${p.note}`);
  store();
  advance();
}

function botAct() {
  const p = players[actor];
  const opponents = alive().length - 1;
  const win = equity(p.cards, opponents);
  const toCall = currentBet - p.bet;
  const style = styles[p.style];
  const strength = win * (opponents + 1);
  if (canRaise(p) && ((strength > style.raise && Math.random() < 0.65) || Math.random() < style.bluff)) {
    const to = currentBet + Math.max(minRaise, Math.round(pot() * (0.4 + Math.random() * 0.6)));
    if (strength > 2) chat.unshift(`${p.name}: "Let's make it interesting."`);
    return act("raise", Math.min(to, p.bet + p.stack));
  }
  const worthIt = win >= toCall / (pot() + toCall) * style.margin && (toCall <= BB * 3 || strength > 0.9);
  act(!toCall || worthIt ? "call" : "fold");
}

function playerAct(type) {
  const p = players[0];
  if (actor !== 0) return;
  const toCall = currentBet - p.bet;
  const opponents = alive().length - 1;
  const win = equity(p.cards, opponents, 250);
  const odds = toCall / (pot() + toCall);
  const strength = win * (opponents + 1);
  const good = type === "fold" ? toCall > 0 && win < odds * 1.15 : type === "raise" ? strength > 1.2 : toCall ? win >= odds * 0.9 : strength < 1.8;
  save.decisions++;
  if (good) save.good++;
  act(type, Number($("amount").value));
}

function nextStreet() {
  players.forEach(p => Object.assign(p, { bet: 0, acted: false, note: p.folded ? "Fold" : p.allin ? "All in" : "" }));
  currentBet = 0;
  minRaise = BB;
  if (board.length === 5) return showdown();
  const amount = board.length ? 1 : 3;
  for (let i = 0; i < amount; i++) board.push(draw(deck));
  say(["Flop", "Turn", "River"][board.length - 3] + " is dealt.");
  turn = dealer;
  advance();
}

function showdown() {
  const contenders = alive();
  const total = pot();
  const you = players[0];
  let contestedWin = false;
  if (contenders.length === 1) {
    contenders[0].stack += total;
    contestedWin = contenders[0] === you;
    say(`${contenders[0].name} wins ${total}, everyone else folded.`);
  } else {
    contenders.forEach(p => p.score = best([...p.cards, ...board]));
    const levels = [...new Set(contenders.map(p => p.total))].sort((a, b) => a - b);
    let previous = 0;
    levels.forEach((level, index) => {
      const cap = index === levels.length - 1 ? Infinity : level;
      const part = players.reduce((sum, p) => sum + Math.min(p.total, cap) - Math.min(p.total, previous), 0);
      previous = level;
      const eligible = contenders.filter(p => p.total >= level);
      const top = Math.max(...eligible.map(p => p.score));
      const winners = eligible.filter(p => p.score === top);
      winners.forEach((p, i) => p.stack += Math.floor(part / winners.length) + (i < part % winners.length ? 1 : 0));
      if (eligible.length > 1) {
        if (winners.includes(you)) contestedWin = true;
        say(`${winners.map(p => p.name).join(" & ")} ${winners.length > 1 ? "split" : "wins"} ${part} with ${handName(top)}.`);
      }
    });
    contenders.forEach(p => p.note = handName(p.score));
  }
  over = true;
  actor = -1;
  const net = you.stack - you.start;
  save.hands++;
  if (contestedWin) save.won++;
  if (net) {
    const average = players.slice(1).reduce((sum, p) => sum + p.elo, 0) / (players.length - 1);
    const expected = 1 / (1 + 10 ** ((average - save.elo) / 400));
    save.elo += Math.round(16 * ((net > 0 ? 1 : 0) - expected));
  }
  you.elo = save.elo;
  save.best = Math.max(save.best, total);
  save.log = [...save.log, { t: Date.now(), e: save.elo }].slice(-2000);
  save.history = [{ c: board.slice(0, 3).map(c => face(c.r)).join(" ") || "Preflop", pot: total, net, t: Date.now() }, ...save.history].slice(0, 30);
  store();
  render();
}

const face = r => ({ 11: "J", 12: "Q", 13: "K", 14: "A" })[r] || r;
const cardHTML = c => `<div class="card ${c.s === 1 || c.s === 2 ? "red" : ""}"><b>${face(c.r)}</b><span>${"♠♥♦♣"[c.s]}</span></div>`;
const signed = n => (n > 0 ? "+" : "") + n;

function render() {
  if (!players.length) return;
  const you = players[0];
  const shown = over && alive().length > 1;
  $("seats").innerHTML = players.map((p, i) => {
    const [x, y] = spots[seatMap[players.length][i]];
    const hole = p.human || (shown && !p.folded) ? p.cards.map(cardHTML).join("") : p.folded ? "" : '<div class="card back"></div><div class="card back"></div>';
    return `<div class="seat ${i === actor ? "turn" : ""} ${p.folded ? "folded" : ""}" style="left:${x}%;top:${y}%">
      <div class="hole">${hole}</div>
      <div class="plate">
        <div class="avatar">${p.name.replace(/[^A-Z]/g, "").slice(0, 2)}</div>
        <div><b>${p.name}</b><small class="elo">${p.elo} ELO${p.style ? " · " + p.style : ""}</small><small>${p.stack} credits</small></div>
        ${i === dealer ? '<span class="dealer">D</span>' : ""}
      </div>
      <em>${p.note}</em>
    </div>`;
  }).join("");
  $("board").innerHTML = board.map(cardHTML).join("") + '<div class="card empty"></div>'.repeat(5 - board.length);
  $("pot").innerHTML = `POT: <b>${pot()}</b>`;
  const mine = actor === 0;
  const toCall = Math.min(currentBet - you.bet, you.stack);
  const raising = mine && canRaise(you);
  $("fold").disabled = !mine || !toCall;
  $("call").disabled = !mine;
  $("raise").disabled = !raising;
  ["fold", "call", "raise"].forEach(id => $(id).hidden = over);
  $("next").hidden = !over;
  $("next").textContent = you.stack > 0 ? "Deal next hand" : "Top up to 1000 credits";
  $("call").textContent = mine && toCall > 0 ? `Call ${toCall}` : "Check";
  $("betting").hidden = !raising;
  if (raising) {
    const min = minTo(you);
    const max = you.bet + you.stack;
    Object.assign($("slider"), { min, max, value: min });
    Object.assign($("amount"), { min, max });
    setAmount(min);
  }
  renderSide();
}

function setAmount(value) {
  const p = players[0];
  const amount = Math.round(Math.min(p.bet + p.stack, Math.max(minTo(p), value || 0)));
  $("slider").value = amount;
  $("amount").value = amount;
  $("raise").textContent = `${currentBet ? "Raise to" : "Bet"} ${amount}`;
}

function renderSide() {
  const winRate = save.hands ? Math.round(save.won / save.hands * 100) : 0;
  const accuracy = save.decisions ? Math.round(save.good / save.decisions * 100) : 0;
  const rows = list => list.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("");
  $("handNo").textContent = handNo;
  $("badge").textContent = `${save.elo} ELO · ${save.credits} credits`;
  $("stats").innerHTML = rows([["ELO", save.elo], ["Win rate", winRate + "%"], ["Accuracy", accuracy + "%"], ["Session", signed(save.elo - sessionElo) + " ELO"], ["Credits", save.credits]]);
  const ranks = [[0, "Rookie"], [1300, "Silver"], [1500, "Gold"], [1800, "Diamond"], [2200, "Master"]];
  const next = ranks.find(r => r[0] > save.elo) || ranks[4];
  const floor = ranks.filter(r => r[0] <= save.elo && r[0] < next[0]).pop()?.[0] || 0;
  $("rank").textContent = `${next[1]} · ${next[0]} ELO`;
  $("progress").value = Math.min(1, Math.max(0, (save.elo - floor) / (next[0] - floor)));
  $("ranges").innerHTML = Object.keys(spans).map(k => `<button data-range="${k}" class="${k === range ? "on" : ""}">${k}</button>`).join("");
  let values = save.log.filter(entry => Date.now() - entry.t <= spans[range] * 864e5).map(entry => entry.e);
  if (values.length < 2) values = [values[0] ?? save.elo, save.elo];
  const low = Math.min(...values);
  const spread = Math.max(...values) - low || 1;
  $("spark").setAttribute("points", values.map((v, i) => `${i / (values.length - 1) * 200},${55 - (v - low) / spread * 50}`).join(" "));
  const item = (a, b) => `<li><span>${a}</span><b>${b}</b></li>`;
  const ago = t => {
    const minutes = Math.floor((Date.now() - t) / 60000);
    return minutes < 1 ? "Now" : minutes < 60 ? minutes + "m" : minutes < 1440 ? Math.floor(minutes / 60) + "h" : Math.floor(minutes / 1440) + "d";
  };
  $("feed").innerHTML = tab === "history" ? save.history.map(h => item(h.c, `${h.pot} (${signed(h.net)}) · ${ago(h.t)}`)).join("") || item("No hands yet", "")
    : tab === "chat" ? chat.map(text => `<li>${text}</li>`).join("")
    : [["Hands played", save.hands], ["Hands won", save.won], ["Win rate", winRate + "%"], ["Accuracy", accuracy + "%"], ["Biggest pot", save.best], ["Peak ELO", Math.max(...save.log.map(l => l.e))]].map(r => item(...r)).join("");
}

function renderSetup() {
  $("counts").innerHTML = [1, 2, 3, 4, 5].map(n => `<button data-count="${n}" class="${n === save.bots ? "on" : ""}">${n} ${n > 1 ? "bots" : "bot"}</button>`).join("");
  $("lineup").innerHTML = roster.slice(0, save.bots).map(p => `<li><span>${p.name}</span><small>${p.style} · ${p.elo} ELO · 1000</small></li>`).join("");
  $("cancel").hidden = !players.length;
}

function resume() {
  $("setup").close();
  if (!over) advance();
}

document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const data = button.dataset;
  if (button.closest("nav") && data.view) {
    document.body.dataset.view = data.view;
    all("nav button").forEach(b => b.classList.toggle("on", b === button));
  }
  if (data.tab) {
    tab = data.tab;
    all("[data-tab]").forEach(b => b.classList.toggle("on", b === button));
    renderSide();
  }
  if (data.range) {
    range = data.range;
    renderSide();
  }
  if (data.count) {
    save.bots = Number(data.count);
    try {
      localStorage.setItem(KEY, JSON.stringify(save));
    } catch {}
    renderSetup();
  }
  if (data.setup !== undefined) {
    clearTimeout(timer);
    renderSetup();
    $("setup").showModal();
  }
  if (data.size) {
    const p = players[0];
    const potAfterCall = pot() + currentBet - p.bet;
    setAmount(data.size === "min" ? minTo(p) : data.size === "all" ? p.bet + p.stack : currentBet + potAfterCall * Number(data.size));
  }
  if (data.info) {
    $("infoBody").innerHTML = data.info === "learn"
      ? "<h2>Hand rankings (best first)</h2><ul>" + ["Royal Flush", ...[...names].reverse()].map(n => `<li>${n}</li>`).join("") + "</ul>"
      : "<h2>Leaderboard</h2><ul>" + [{ name: "You", elo: save.elo }, ...roster].sort((a, b) => b.elo - a.elo).map(p => `<li><span>${p.name}</span><b>${p.elo}</b></li>`).join("") + "</ul>";
    $("info").showModal();
  }
});

$("fold").onclick = () => playerAct("fold");
$("call").onclick = () => playerAct("call");
$("raise").onclick = () => playerAct("raise");
$("slider").oninput = event => setAmount(Number(event.target.value));
$("amount").onchange = event => setAmount(Number(event.target.value));
$("next").onclick = () => {
  if (players[0].stack <= 0) {
    players[0].stack = 1000;
    say("You top up to 1000 credits.");
    store();
  }
  startHand();
};
$("start").onclick = () => {
  $("setup").close();
  newTable();
};
$("cancel").onclick = resume;
$("setup").addEventListener("cancel", event => {
  event.preventDefault();
  if (players.length) resume();
});
$("close").onclick = () => $("info").close();
$("reset").onclick = () => {
  if (!confirm("Reset all progress to 1000 credits?")) return;
  try {
    localStorage.removeItem(KEY);
  } catch {}
  location.reload();
};

renderSetup();
renderSide();
$("setup").showModal();s