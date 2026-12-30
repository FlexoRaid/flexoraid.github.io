const $ = id => document.getElementById(id);
const all = selector => document.querySelectorAll(selector);
const KEY = "slotsArena";
const defaults = () => ({ credits: 1000, elo: 1200, log: [{ t: Date.now(), e: 1200 }], spins: 0, won: 0, best: 0, bet: 10, bets: [], history: [], free: null });
const roster = [
  { name: "IceColdKira", elo: 1340 },
  { name: "NightOwlPro", elo: 1275 },
  { name: "SilentRiver", elo: 1220 },
  { name: "QuantumBluff", elo: 1180 },
  { name: "VoidWalker", elo: 1410 }
];
const weights = { t: 2, d: 3, s: 4, B3: 4, B2: 6, B1: 9, C: 3, X: 33 };
const bar = '<span class="bar">BAR</span>';
const symbols = {
  t: '<span class="seven t">777</span>',
  d: '<span class="seven d">77</span>',
  s: '<span class="seven s">7</span>',
  B3: bar.repeat(3),
  B2: bar.repeat(2),
  B1: bar,
  C: '<span class="cherry">🍒</span>',
  X: '<span class="blank">—</span>',
  S: '<span class="bonus">SPIN</span>'
};
const pays = [
  ["t", "3 × Triple 777", 1500],
  ["d", "3 × Double 77", 300],
  ["s", "3 × Single 7", 150],
  ["B3", "3 × Triple BAR", 80],
  ["c3", "3 × 🍒", 50],
  ["B2", "3 × Double BAR", 50],
  ["any7", "Any 3 sevens", 40],
  ["B1", "3 × Single BAR", 25],
  ["anybar", "Any 3 BARs", 10],
  ["c2", "Any 2 🍒", 8],
  ["c1", "Any 1 🍒", 2]
];
const spans = { All: Infinity, "6m": 182, "30d": 30, "7d": 7, "1d": 1 };

let save = defaults();
try {
  save = { ...save, ...JSON.parse(localStorage.getItem(KEY)) };
} catch {}
let sessionElo = save.elo;
let chat = [];
let tab = "history";
let range = "All";
let pending = null;
let auto = false;
let turbo = false;
let timer;
let hit = null;
let shown = [["B1", "t", "C"], ["d", "t", "B2"], ["C", "t", "s"]];

const signed = n => (n > 0 ? "+" : "") + n;
const maxBet = () => Math.max(5, Math.min(500, save.credits - save.credits % 5));
const item = (a, b) => `<li><span>${a}</span><b>${b}</b></li>`;
const symbolHTML = id => `<div class="sym">${symbols[id]}</div>`;

function store() {
  try {
    localStorage.setItem(KEY, JSON.stringify(save));
  } catch {}
}

function say(text) {
  chat.unshift(text);
  chat = chat.slice(0, 40);
}

function banner(text, win) {
  $("banner").textContent = text;
  $("banner").classList.toggle("win", Boolean(win));
}

function draw(bonus) {
  const pool = Object.entries(bonus ? { ...weights, S: 4 } : weights);
  let roll = Math.random() * pool.reduce((sum, [, w]) => sum + w, 0);
  return pool.find(([, w]) => (roll -= w) < 0)[0];
}

function evaluate(line) {
  const [first] = line;
  if (["t", "d", "s", "B3", "B2", "B1"].includes(first) && line.every(x => x === first)) return first;
  if (line.every(x => ["t", "d", "s"].includes(x))) return "any7";
  if (line.every(x => x.startsWith("B"))) return "anybar";
  const cherries = line.filter(x => x === "C").length;
  return cherries ? "c" + cherries : null;
}

function drawReels() {
  all(".strip").forEach((strip, i) => {
    strip.getAnimations().forEach(a => a.cancel());
    strip.style.transform = "";
    strip.innerHTML = shown[i].map(symbolHTML).join("");
  });
}

function animate(next) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  return Promise.all([...all(".strip")].map((strip, i) => {
    const filler = Array.from({ length: 14 + i * 6 }, () => draw(i === 1));
    const list = [draw(), ...next[i], ...filler, ...shown[i]];
    const end = `translateY(${-100 / list.length}%)`;
    strip.innerHTML = list.map(symbolHTML).join("");
    strip.style.transform = end;
    const duration = still ? 1 : turbo ? 300 + i * 160 : 1000 + i * 450;
    return strip.animate([{ transform: `translateY(${-(list.length - 3) / list.length * 100}%)` }, { transform: end }], { duration, easing: "cubic-bezier(.2,.7,.3,1.06)" }).finished;
  }));
}

async function spin() {
  clearTimeout(timer);
  if (pending) return;
  const free = save.free;
  if (!free && save.credits < 5) return render();
  const bet = free ? free.bet : Math.min(save.bet, maxBet());
  const next = [0, 1, 2].map(i => [draw(i === 1), draw(i === 1 && !free), draw(i === 1)]);
  pending = { bet, free, next };
  hit = null;
  if (!free) {
    save.bets = [bet, ...save.bets].slice(0, 10);
  }
  banner(free ? `Free spin, wins pay ×${free.mult}` : "Spinning…");
  render();
  try {
    await animate(next);
  } catch {
    return;
  }
  settle();
  shown = next;
  drawReels();
  render();
  if (save.free) timer = setTimeout(spin, turbo ? 600 : 1400);
  else if (auto && save.credits >= 5) timer = setTimeout(spin, turbo ? 350 : 900);
}

function settle() {
  if (!pending) return;
  const { bet, free, next } = pending;
  pending = null;
  const line = next.map(reel => reel[1]);
  hit = evaluate(line);
  const row = pays.find(p => p[0] === hit);
  const win = row ? row[2] * bet * (free ? free.mult : 1) : 0;
  const cost = free ? 0 : bet;
  const net = win - cost;
  save.credits += net;
  save.free = null;
  if (!free) save.spins++;
  if (win) {
    save.won += free ? 0 : 1;
    save.best = Math.max(save.best, win);
  }
  if (net > 0) save.elo += 4 + Math.min(16, Math.floor(win / bet / 10));
  else if (net < 0) save.elo = Math.max(100, save.elo - 1);
  if (line[1] === "S") {
    const roll = Math.random();
    save.free = { bet, mult: roll < 0.6 ? 2 : roll < 0.9 ? 3 : 5 };
  }
  const label = row ? row[1] : "No win";
  let text = win ? `WIN ${win} · ${label}` : "No win this time";
  if (save.free) text = (win ? text + " · " : "") + `SPIN! Free spin ×${save.free.mult}`;
  banner(text, win || save.free);
  say(text);
  save.log = [...save.log, { t: Date.now(), e: save.elo }].slice(-2000);
  save.history = [{ c: free ? `Free: ${label}` : label, bet, net, t: Date.now() }, ...save.history].slice(0, 30);
  store();
}

function paytableHTML(bet) {
  return pays.map(([id, name, mult]) => `<li class="${id === hit ? "hit" : ""}"><span>${name}</span><b title="${mult}× bet">${mult}× = ${mult * bet}</b></li>`).join("");
}

function render() {
  const busy = Boolean(pending);
  if (!busy && !save.free && save.credits >= 5) save.bet = Math.min(save.bet, maxBet());
  const bet = pending ? pending.bet : save.free ? save.free.bet : save.bet;
  const broke = !busy && !save.free && save.credits < 5;
  Object.assign($("slider"), { max: maxBet(), disabled: busy || Boolean(save.free) });
  $("slider").value = bet;
  all("[data-bet]").forEach(b => {
    const value = b.dataset.bet === "max" ? maxBet() : Number(b.dataset.bet);
    b.disabled = busy || Boolean(save.free) || value > save.credits;
    b.classList.toggle("on", value === bet);
  });
  $("spin").textContent = save.free ? `Free spin ×${save.free.mult}` : `Spin ${bet}`;
  $("spin").disabled = busy || broke;
  $("spin").hidden = broke;
  $("repeat").hidden = broke;
  $("repeat").disabled = busy || Boolean(save.free) || !save.bets.length || save.bets[0] > save.credits;
  $("repeat").textContent = save.bets.length ? `Repeat Bet ${save.bets[0]}` : "Repeat Bet";
  $("topup").hidden = !broke;
  $("fresh").disabled = busy;
  $("jackpot").textContent = 1500 * bet;
  $("paytable").innerHTML = paytableHTML(bet);
  renderSide();
}

function renderSide() {
  const winRate = save.spins ? Math.round(save.won / save.spins * 100) : 0;
  const credits = save.credits - (pending && !pending.free ? pending.bet : 0);
  $("spinNo").textContent = save.spins;
  $("badge").textContent = `${save.elo} ELO · ${credits} credits`;
  $("stats").innerHTML = [["ELO", save.elo], ["Win rate", winRate + "%"], ["Biggest Win", save.best], ["Session", signed(save.elo - sessionElo) + " ELO"], ["Credits", credits]].map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("");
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
  const ago = t => {
    const minutes = Math.floor((Date.now() - t) / 60000);
    return minutes < 1 ? "Now" : minutes < 60 ? minutes + "m" : minutes < 1440 ? Math.floor(minutes / 60) + "h" : Math.floor(minutes / 1440) + "d";
  };
  $("feed").innerHTML = tab === "history" ? save.history.map(h => item(h.c, `${h.bet} (${signed(h.net)}) · ${ago(h.t)}`)).join("") || item("No spins yet", "")
    : tab === "chat" ? chat.map(text => `<li>${text}</li>`).join("") || item("No messages yet", "")
    : [["Spins played", save.spins], ["Spins won", save.won], ["Win rate", winRate + "%"], ["Biggest Win", save.best], ["Peak ELO", Math.max(...save.log.map(l => l.e))], ["Last bets", save.bets.slice(0, 5).join(", ") || "None"]].map(r => item(...r)).join("");
}

function setBet(value) {
  save.bet = Math.max(5, Math.min(maxBet(), value));
  hit = null;
  store();
  render();
}

document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const data = button.dataset;
  if (data.view) {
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
  if (data.bet) setBet(data.bet === "max" ? maxBet() : Number(data.bet));
  if (data.info) {
    $("infoBody").innerHTML = data.info === "paytable"
      ? `<h2>Paytable</h2><ul class="paytable">${paytableHTML(save.free ? save.free.bet : save.bet)}</ul><p>Only the middle line pays. SPIN on reel 2 awards a free spin with a ×2, ×3 or ×5 multiplier.</p>`
      : "<h2>Leaderboard</h2><ul>" + [{ name: "You", elo: save.elo }, ...roster].sort((a, b) => b.elo - a.elo).map(p => item(p.name, p.elo)).join("") + "</ul>";
    $("info").showModal();
  }
});

$("spin").onclick = spin;
$("repeat").onclick = () => {
  setBet(save.bets[0]);
  spin();
};
$("slider").oninput = event => setBet(Number(event.target.value));
$("auto").onclick = () => {
  auto = !auto;
  $("auto").setAttribute("aria-pressed", auto);
  if (auto) spin();
  else if (!save.free) clearTimeout(timer);
};
$("turbo").onclick = () => {
  turbo = !turbo;
  $("turbo").setAttribute("aria-pressed", turbo);
};
$("topup").onclick = () => {
  save.credits = 1000;
  say("You top up to 1000 credits.");
  banner("Topped up to 1000 credits");
  store();
  render();
};
$("fresh").onclick = () => {
  clearTimeout(timer);
  auto = false;
  $("auto").setAttribute("aria-pressed", false);
  shown = [0, 1, 2].map(() => [draw(), draw(), draw()]);
  chat = [];
  hit = null;
  sessionElo = save.elo;
  drawReels();
  banner("New machine ready. Good luck!");
  render();
};
$("reset").onclick = () => {
  if (!confirm("Reset all progress to 1000 credits?")) return;
  clearTimeout(timer);
  pending = null;
  try {
    localStorage.removeItem(KEY);
  } catch {}
  location.reload();
};
$("close").onclick = () => $("info").close();
window.addEventListener("pagehide", settle);

drawReels();
banner(save.free ? `Your free spin ×${save.free.mult} is waiting` : "Place your bet and spin");
render();