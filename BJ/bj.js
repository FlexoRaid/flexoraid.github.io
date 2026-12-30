const $ = id => document.getElementById(id);
const all = selector => document.querySelectorAll(selector);
const KEY = "blackjackArena";
const MIN = 10;
const MAX = 500;
const START = 1000;
const DECKS = 6;
const CUT = 78;
const DEALER_ELO = 1200;
const spans = { All: Infinity, "6m": 182, "30d": 30, "7d": 7, "1d": 1 };
const rivals = [
  { name: "IceColdKira", elo: 1340 },
  { name: "NightOwlPro", elo: 1275 },
  { name: "SilentRiver", elo: 1220 },
  { name: "QuantumBluff", elo: 1180 },
  { name: "VoidWalker", elo: 1410 }
];
const defaults = () => ({
  credits: START,
  elo: 1200,
  peak: 1200,
  log: [{ t: Date.now(), e: 1200 }],
  hands: 0,
  won: 0,
  good: 0,
  decisions: 0,
  biggestBet: 0,
  biggestWin: 0,
  history: [],
  seats: 1,
  bet: 20,
  rounds: 0,
  table: { phase: "bet", shoe: [], dealer: [], hands: [], active: -1 }
});

let save = defaults();
try {
  save = { ...save, ...JSON.parse(localStorage.getItem(KEY)) };
} catch {}
const sessionElo = save.elo;
let table = save.table;
let chat = [];
let timer;
let tab = "history";
let range = "All";

function store() {
  try {
    localStorage.setItem(KEY, JSON.stringify(save));
  } catch {}
}

function say(text) {
  chat.unshift(text);
  chat = chat.slice(0, 40);
  $("status").textContent = text;
}

function newShoe() {
  const cards = Array.from({ length: DECKS * 52 }, (_, i) => ({ r: 2 + Math.floor(i % 52 / 4), s: i % 4 }));
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  table.shoe = cards;
  say("Dealer shuffles a fresh 6-deck shoe.");
}

function draw() {
  if (!table.shoe.length) newShoe();
  return table.shoe.pop();
}

const points = card => card.r === 14 ? 11 : Math.min(card.r, 10);
const face = r => ({ 11: "J", 12: "Q", 13: "K", 14: "A" })[r] || r;
const signed = n => (n > 0 ? "+" : "") + n;

function value(cards) {
  let total = cards.reduce((sum, c) => sum + points(c), 0);
  let aces = cards.filter(c => c.r === 14).length;
  while (total > 21 && aces) {
    total -= 10;
    aces--;
  }
  return { total, soft: aces > 0 };
}

const isNatural = hand => !hand.split && hand.cards.length === 2 && value(hand.cards).total === 21;
const dealerNatural = () => table.dealer.length === 2 && value(table.dealer).total === 21;
const activeHand = () => table.phase === "play" ? table.hands[table.active] : null;
const seatCount = () => Math.min(save.seats, Math.floor(save.credits / MIN));
const limit = () => Math.max(MIN, Math.floor(save.credits / Math.max(1, seatCount()) / 2) * 2);

function canDouble(hand) {
  return Boolean(hand) && hand.cards.length === 2 && save.credits >= hand.bet;
}

function canSplit(hand) {
  return Boolean(hand) && hand.cards.length === 2 && points(hand.cards[0]) === points(hand.cards[1]) && save.credits >= hand.bet && table.hands.filter(h => h.seat === hand.seat).length < 4;
}

function basicStrategy(hand) {
  const up = points(table.dealer[0]);
  const { total, soft } = value(hand.cards);
  const double = fallback => canDouble(hand) ? "double" : fallback;
  if (canSplit(hand)) {
    const pair = points(hand.cards[0]);
    const split = pair === 11 || pair === 8
      || (pair === 9 && up !== 7 && up < 10)
      || ((pair === 7 || pair === 3 || pair === 2) && up <= 7)
      || (pair === 6 && up <= 6)
      || (pair === 4 && (up === 5 || up === 6));
    if (split) return "split";
  }
  if (soft) {
    if (total >= 19) return "stand";
    if (total === 18) {
      if (up >= 3 && up <= 6) return double("stand");
      return up <= 8 ? "stand" : "hit";
    }
    const lowest = total === 17 ? 3 : total >= 15 ? 4 : total >= 13 ? 5 : 7;
    return up >= lowest && up <= 6 ? double("hit") : "hit";
  }
  if (total >= 17) return "stand";
  if (total >= 13) return up <= 6 ? "stand" : "hit";
  if (total === 12) return up >= 4 && up <= 6 ? "stand" : "hit";
  if (total === 11) return up <= 10 ? double("hit") : "hit";
  if (total === 10) return up <= 9 ? double("hit") : "hit";
  if (total === 9) return up >= 3 && up <= 6 ? double("hit") : "hit";
  return "hit";
}

function deal() {
  if (table.phase !== "bet") return;
  if (save.credits < MIN) {
    save.credits = START;
    say("You top up to 1000 credits.");
    store();
    return render();
  }
  if (table.shoe.length < CUT) newShoe();
  const seats = seatCount();
  const bet = clampBet(save.bet);
  if (seats < save.seats) say(`Not enough credits for ${save.seats} seats, playing ${seats}.`);
  save.credits -= bet * seats;
  save.biggestBet = Math.max(save.biggestBet, bet);
  save.rounds++;
  table.hands = Array.from({ length: seats }, (_, seat) => ({ seat, cards: [], bet, done: false, split: false, result: "", net: 0 }));
  table.dealer = [];
  for (let i = 0; i < 2; i++) {
    table.hands.forEach(h => h.cards.push(draw()));
    table.dealer.push(draw());
  }
  table.phase = "play";
  table.active = 0;
  say(`Bets placed: ${bet * seats}. Dealer shows ${face(table.dealer[0].r)}.`);
  table.hands.forEach(h => {
    if (isNatural(h)) {
      h.done = true;
      say(`Seat ${h.seat + 1} has Blackjack!`);
    }
  });
  if (points(table.dealer[0]) >= 10 && dealerNatural()) {
    say("Dealer has Blackjack.");
    return settle();
  }
  advance();
}

function advance() {
  table.hands.forEach(h => {
    if (value(h.cards).total >= 21) h.done = true;
  });
  table.active = table.hands.findIndex(h => !h.done);
  if (table.active < 0) table.phase = "dealer";
  store();
  render();
  if (table.phase === "dealer") timer = setTimeout(dealerStep, 800);
}

function dealerStep() {
  const live = table.hands.some(h => value(h.cards).total <= 21 && !isNatural(h));
  if (live && value(table.dealer).total < 17) {
    table.dealer.push(draw());
    say(`Dealer draws, now ${value(table.dealer).total}.`);
    store();
    render();
    timer = setTimeout(dealerStep, 800);
    return;
  }
  settle();
}

function act(type) {
  const hand = activeHand();
  if (!hand) return;
  if (type === "double" && !canDouble(hand)) return;
  if (type === "split" && !canSplit(hand)) return;
  save.decisions++;
  if (basicStrategy(hand) === type) save.good++;
  const label = `Seat ${hand.seat + 1}`;
  if (type === "hit") {
    hand.cards.push(draw());
    say(`${label} hits: ${value(hand.cards).total}.`);
  } else if (type === "stand") {
    hand.done = true;
    say(`${label} stands on ${value(hand.cards).total}.`);
  } else if (type === "double") {
    save.credits -= hand.bet;
    hand.bet *= 2;
    hand.cards.push(draw());
    hand.done = true;
    save.biggestBet = Math.max(save.biggestBet, hand.bet);
    say(`${label} doubles: ${value(hand.cards).total}.`);
  } else {
    const aces = hand.cards[0].r === 14;
    const other = { seat: hand.seat, cards: [hand.cards.pop()], bet: hand.bet, done: aces, split: true, result: "", net: 0 };
    save.credits -= hand.bet;
    hand.split = true;
    hand.done = aces;
    hand.cards.push(draw());
    other.cards.push(draw());
    table.hands.splice(table.active + 1, 0, other);
    say(`${label} splits${aces ? " aces, one card each" : ""}.`);
  }
  advance();
}

function settle() {
  clearTimeout(timer);
  const house = value(table.dealer).total;
  table.hands.forEach(h => {
    const total = value(h.cards).total;
    let factor;
    if (isNatural(h)) {
      factor = dealerNatural() ? 0 : 1.5;
      h.result = factor ? "Blackjack" : "Push";
    } else if (total > 21 || dealerNatural()) {
      factor = -1;
      h.result = total > 21 ? "Bust" : "Lose";
    } else if (house > 21 || total > house) {
      factor = 1;
      h.result = "Win";
    } else {
      factor = total === house ? 0 : -1;
      h.result = factor ? "Lose" : "Push";
    }
    h.net = h.bet * factor;
    h.done = true;
    save.credits += h.bet + h.net;
    save.hands++;
    if (h.net > 0) save.won++;
  });
  const net = table.hands.reduce((sum, h) => sum + h.net, 0);
  const staked = table.hands.reduce((sum, h) => sum + h.bet, 0);
  if (net) {
    const expected = 1 / (1 + 10 ** ((DEALER_ELO - save.elo) / 400));
    save.elo += Math.round(16 * ((net > 0 ? 1 : 0) - expected));
  }
  save.peak = Math.max(save.peak, save.elo);
  save.biggestWin = Math.max(save.biggestWin, net);
  save.log = [...save.log, { t: Date.now(), e: save.elo }].slice(-2000);
  const totals = table.hands.map(h => value(h.cards).total).join(", ");
  save.history = [{ c: `${totals} vs ${house}`, bet: staked, net, t: Date.now() }, ...save.history].slice(0, 30);
  table.phase = "bet";
  table.active = -1;
  say(`Dealer has ${house > 21 ? "busted" : house}. ${net > 0 ? `You win ${net}.` : net < 0 ? `You lose ${-net}.` : "You break even."}`);
  store();
  render();
}

function cardHTML(c) {
  return `<div class="card ${c.s === 1 || c.s === 2 ? "red" : ""}"><b>${face(c.r)}</b><span>${"♠♥♦♣"[c.s]}</span></div>`;
}

const emptyCards = '<div class="card empty"></div>'.repeat(2);

function valueHTML(hand) {
  const { total, soft } = value(hand.cards);
  if (total > 21) return '<span class="value bust">Bust</span>';
  if (isNatural(hand)) return '<span class="value best">Blackjack</span>';
  return `<span class="value ${total === 21 ? "best" : ""}">${soft && total < 21 ? "Soft " : ""}${total}</span>`;
}

function handHTML(hand) {
  const note = hand.result ? `${hand.result}${hand.net ? " " + signed(hand.net) : ""}` : `Bet ${hand.bet}`;
  return `<div class="hand ${hand === activeHand() ? "active" : ""}">
    ${valueHTML(hand)}
    <div class="cards">${hand.cards.map(cardHTML).join("")}</div>
    <em>${note}</em>
  </div>`;
}

function renderTable() {
  const hidden = table.phase === "play";
  const shown = hidden ? table.dealer.slice(0, 1) : table.dealer;
  const dealerCards = shown.map(cardHTML).join("") + (hidden ? '<div class="card back"></div>' : "");
  const dealerValue = !shown.length ? "" : hidden ? `<span class="value">${value(shown).total}</span>` : valueHTML({ cards: shown });
  $("dealer").innerHTML = `<div class="plate">
      <div class="avatar">D</div>
      <div><b>Dealer</b><small>Stands on all 17</small></div>
      <span class="marker">D</span>
    </div>
    <div class="cards">${dealerCards || emptyCards}</div>
    ${dealerValue}`;
  const staked = table.hands.reduce((sum, h) => sum + h.bet, 0);
  const planned = save.credits < MIN ? 0 : clampBet(save.bet) * seatCount();
  const betting = table.phase === "bet";
  $("pot").innerHTML = `${betting ? "NEXT BET" : "POT"}: <b>${betting ? planned : staked}</b><small>Blackjack pays 3:2 · ${table.shoe.length || DECKS * 52} cards left</small>`;
  const count = table.hands.length && !betting ? Math.max(...table.hands.map(h => h.seat)) + 1 : save.seats;
  $("seats").innerHTML = Array.from({ length: count }, (_, seat) => {
    const hands = table.hands.filter(h => h.seat === seat);
    const turn = activeHand()?.seat === seat;
    const content = hands.length ? hands.map(handHTML).join("") : `<div class="hand"><div class="cards">${emptyCards}</div></div>`;
    return `<div class="seat ${turn ? "turn" : ""}">
      <div class="hands">${content}</div>
      <div class="plate">
        <div class="avatar">S${seat + 1}</div>
        <div><b>Seat ${seat + 1}</b><small class="elo">${save.elo} ELO</small><small>${hands.reduce((sum, h) => sum + h.bet, 0)} staked</small></div>
      </div>
    </div>`;
  }).join("");
  document.querySelector(".table").classList.toggle("crowded", Math.max(count, table.hands.length) > 2);
}

function render() {
  const betting = table.phase === "bet";
  const broke = betting && save.credits < MIN;
  const hand = activeHand();
  renderTable();
  ["hit", "stand", "double", "split"].forEach(id => $(id).hidden = betting);
  $("hit").disabled = !hand;
  $("stand").disabled = !hand;
  $("double").disabled = !canDouble(hand);
  $("split").disabled = !canSplit(hand);
  $("deal").hidden = !betting;
  $("deal").textContent = broke ? "Top up to 1000 credits" : "Deal next hand";
  $("betting").hidden = !betting || broke;
  $("shoe").disabled = !betting;
  $("seatsButton").disabled = !betting;
  if (betting && !broke) {
    Object.assign($("slider"), { min: MIN, max: limit(), step: 2 });
    Object.assign($("amount"), { min: MIN, max: limit() });
    showBet(clampBet(save.bet));
  }
  renderSide();
}

function clampBet(amount) {
  return Math.min(limit(), Math.max(MIN, Math.round((amount || 0) / 2) * 2));
}

function showBet(amount) {
  $("slider").value = amount;
  $("amount").value = amount;
}

function setBet(amount) {
  save.bet = clampBet(amount);
  showBet(save.bet);
  store();
  renderTable();
}

function renderSide() {
  const winRate = save.hands ? Math.round(save.won / save.hands * 100) : 0;
  const accuracy = save.decisions ? Math.round(save.good / save.decisions * 100) : 0;
  const rows = list => list.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("");
  $("roundNo").textContent = save.rounds;
  $("badge").textContent = `${save.elo} ELO · ${save.credits} credits`;
  $("stats").innerHTML = rows([["ELO", save.elo], ["Win rate", winRate + "%"], ["Basic strategy", accuracy + "%"], ["Session", signed(save.elo - sessionElo) + " ELO"], ["Credits", save.credits]]);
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
  $("feed").innerHTML = tab === "history" ? save.history.map(h => item(h.c, `${h.bet} (${signed(h.net)}) · ${ago(h.t)}`)).join("") || item("No hands yet", "")
    : tab === "chat" ? chat.map(text => `<li>${text}</li>`).join("") || item("No messages yet", "")
    : [["Hands played", save.hands], ["Hands won", save.won], ["Win rate", winRate + "%"], ["Basic strategy", accuracy + "%"], ["Biggest bet", save.biggestBet], ["Biggest win", save.biggestWin], ["Peak ELO", save.peak]].map(r => item(...r)).join("");
}

function renderSetup() {
  $("counts").innerHTML = [1, 2, 3].map(n => `<button data-count="${n}" class="${n === save.seats ? "on" : ""}">${n} ${n > 1 ? "seats" : "seat"}</button>`).join("");
  $("lineup").innerHTML = Array.from({ length: save.seats }, (_, i) => `<li><span>Seat ${i + 1}</span><small>You vs Dealer · ${MIN}+ credits</small></li>`).join("");
}

function infoHTML(type) {
  const list = items => `<ul>${items.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join("")}</ul>`;
  if (type === "board") {
    const players = [{ name: "You", elo: save.elo }, ...rivals].sort((a, b) => b.elo - a.elo);
    return "<h2>Leaderboard</h2>" + list(players.map(p => [p.name, p.elo]));
  }
  return "<h2>Blackjack rules</h2>"
    + "<p class=\"muted\">Get closer to 21 than the dealer without going over. Number cards count their value, J, Q and K count 10, an Ace counts 1 or 11.</p>"
    + "<h3>Payouts</h3>"
    + list([["Natural Blackjack", "3:2"], ["Win", "1:1"], ["Push (tie)", "Bet returned"], ["Bust or lower total", "Bet lost"]])
    + "<h3>Actions</h3>"
    + list([["Hit", "Take a card"], ["Stand", "Keep your total"], ["Double", "Double the bet, one card"], ["Split", "Two cards of equal value"]])
    + "<h3>Table rules</h3>"
    + list([["Dealer", "Stands on all 17"], ["Dealer Blackjack", "Checked with A or 10 up"], ["After split", "Double allowed, up to 4 hands"], ["Split Aces", "One card each, 21 pays 1:1"], ["Shoe", "6 decks"]]);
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
    save.seats = Number(data.count);
    table.hands = [];
    table.dealer = [];
    store();
    renderSetup();
    render();
  }
  if (data.size) {
    const sizes = { min: MIN, quarter: limit() / 4, half: limit() / 2, max: MAX, all: limit() };
    setBet(sizes[data.size]);
  }
  if (data.info) {
    $("infoBody").innerHTML = infoHTML(data.info);
    $("info").showModal();
  }
});

["hit", "stand", "double", "split"].forEach(id => $(id).onclick = () => act(id));
$("deal").onclick = deal;
$("slider").oninput = event => setBet(Number(event.target.value));
$("amount").onchange = event => setBet(Number(event.target.value));
$("shoe").onclick = () => {
  if (table.phase !== "bet") return;
  table.hands = [];
  table.dealer = [];
  newShoe();
  store();
  render();
};
$("seatsButton").onclick = () => {
  renderSetup();
  $("setup").showModal();
};
$("start").onclick = () => $("setup").close();
$("close").onclick = () => $("info").close();
$("reset").onclick = () => {
  if (!confirm("Reset all progress to 1000 credits?")) return;
  clearTimeout(timer);
  try {
    localStorage.removeItem(KEY);
  } catch {}
  location.reload();
};

if (!table.shoe.length) newShoe();
store();
renderSetup();
render();
if (table.phase === "bet") $("setup").showModal();
if (table.phase === "dealer") timer = setTimeout(dealerStep, 800);
