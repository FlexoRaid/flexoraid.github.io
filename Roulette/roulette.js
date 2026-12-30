const $ = id => document.getElementById(id);
const all = selector => document.querySelectorAll(selector);
const KEY = "rouletteArena";
const START = 1000;
const HOUSE_ELO_K = 16;
const DURATION = 5000;
const ORDER = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
const REDS = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
const STEP = 360 / ORDER.length;
const CHIPS = { 10: "#3b6fd4", 25: "#148a4b", 50: "#c9362b", 100: "#22232b", 250: "#8a45c9", 500: "#c98a1e" };
const spans = { All: Infinity, "6m": 182, "30d": 30, "7d": 7, "1d": 1 };
const rivals = [
  { name: "IceColdKira", elo: 1340 },
  { name: "NightOwlPro", elo: 1275 },
  { name: "SilentRiver", elo: 1220 },
  { name: "QuantumBluff", elo: 1180 },
  { name: "VoidWalker", elo: 1410 }
];
const outside = {
  red: { label: "Red", odds: 1, wins: n => REDS.includes(n) },
  black: { label: "Black", odds: 1, wins: n => n > 0 && !REDS.includes(n) },
  even: { label: "Even", odds: 1, wins: n => n > 0 && n % 2 === 0 },
  odd: { label: "Odd", odds: 1, wins: n => n % 2 === 1 },
  low: { label: "1–18", odds: 1, wins: n => n >= 1 && n <= 18 },
  high: { label: "19–36", odds: 1, wins: n => n >= 19 },
  d1: { label: "1st 12", odds: 2, wins: n => n >= 1 && n <= 12 },
  d2: { label: "2nd 12", odds: 2, wins: n => n >= 13 && n <= 24 },
  d3: { label: "3rd 12", odds: 2, wins: n => n >= 25 },
  c1: { label: "2:1", odds: 2, wins: n => n > 0 && n % 3 === 1 },
  c2: { label: "2:1", odds: 2, wins: n => n > 0 && n % 3 === 2 },
  c3: { label: "2:1", odds: 2, wins: n => n > 0 && n % 3 === 0 }
};
const defaults = () => ({
  credits: START,
  elo: 1200,
  peak: 1200,
  log: [{ t: Date.now(), e: 1200 }],
  spins: 0,
  won: 0,
  biggestWin: 0,
  numbers: [],
  history: [],
  bets: {},
  last: {},
  chip: 10,
  pending: null
});

let save = defaults();
try {
  save = { ...save, ...JSON.parse(localStorage.getItem(KEY)) };
} catch {}
const sessionElo = save.elo;
let chat = [];
let tab = "history";
let range = "All";
let timer;
let wheelAngle = 0;
let ballAngle = 0;
let shownNumber = null;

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

const color = n => n === 0 ? "green" : REDS.includes(n) ? "red" : "black";
const total = bets => Object.values(bets).reduce((sum, amount) => sum + amount, 0);
const signed = n => (n > 0 ? "+" : "") + n;
const rule = key => key in outside ? outside[key] : { odds: 35, wins: n => n === Number(key.slice(1)) };
const payout = (bets, n) => Object.entries(bets).reduce((sum, [key, amount]) => sum + (rule(key).wins(n) ? amount * (rule(key).odds + 1) : 0), 0);

function point(radius, degrees) {
  const angle = degrees * Math.PI / 180;
  return `${(radius * Math.sin(angle)).toFixed(2)} ${(-radius * Math.cos(angle)).toFixed(2)}`;
}

function sector(inner, outer, from, to) {
  return `M${point(outer, from)} A${outer} ${outer} 0 0 1 ${point(outer, to)} L${point(inner, to)} A${inner} ${inner} 0 0 0 ${point(inner, from)} Z`;
}

function buildWheel() {
  $("rotor").innerHTML = ORDER.map((n, i) => {
    const from = i * STEP - STEP / 2;
    const to = from + STEP;
    return `<path class="pocket ${color(n)}" d="${sector(66, 82, from, to)}"/>
      <path class="pocket inner ${color(n)}" d="${sector(52, 66, from, to)}"/>
      <text class="label" y="-72" transform="rotate(${i * STEP})">${n}</text>`;
  }).join("")
    + '<circle r="52" class="hub"/>'
    + [0, 90, 180, 270].map(a => `<circle class="rim" r="3" cy="-42" transform="rotate(${a + 45})"/>`).join("");
}

function buildLayout() {
  const field = (key, label, style, area, small) => `<button data-bet="${key}" class="${style}" style="--area:${area};--small:${small}">${label}</button>`;
  let html = field("n0", 0, "green", "1 / 1 / 4 / 2", "1 / 3 / 2 / 6");
  for (let n = 1; n <= 36; n++) {
    const group = Math.ceil(n / 3);
    const place = (n - 1) % 3;
    html += field(`n${n}`, n, color(n), `${3 - place} / ${group + 1}`, `${group + 1} / ${place + 3}`);
  }
  for (let i = 1; i <= 3; i++) {
    html += field(`c${i}`, "2:1", "", `${4 - i} / 14`, `14 / ${i + 2}`);
    html += field(`d${i}`, outside[`d${i}`].label, "", `4 / ${i * 4 - 2} / 5 / ${i * 4 + 2}`, `${i * 4 - 2} / 2 / ${i * 4 + 2} / 3`);
  }
  ["low", "even", "red", "black", "odd", "high"].forEach((key, i) => {
    const style = key === "red" || key === "black" ? key : "";
    html += field(key, outside[key].label, style, `5 / ${i * 2 + 2} / 6 / ${i * 2 + 4}`, `${i * 2 + 2} / 1 / ${i * 2 + 4} / 2`);
  });
  $("layout").innerHTML = html;
}

function turn(wheelTime, ballTime, radius) {
  const ease = "cubic-bezier(0.12, 0.6, 0.18, 1)";
  $("rotor").style.transition = wheelTime ? `transform ${wheelTime}ms ${ease}` : "none";
  $("arm").style.transition = ballTime ? `transform ${ballTime}ms ${ease}` : "none";
  $("rotor").style.transform = `rotate(${wheelAngle}deg)`;
  $("arm").style.transform = `rotate(${ballAngle}deg)`;
  $("ball").style.transform = `translateY(-${radius}px)`;
}

function showResult(n) {
  shownNumber = n;
  $("result").textContent = n === null ? "" : n;
  $("result").style.fill = n === null || color(n) === "black" ? "#fff" : color(n) === "red" ? "#ff6b60" : "#4be36b";
  $("resultName").textContent = n === null ? "PLACE YOUR BETS" : color(n).toUpperCase();
}

function place(key) {
  if (save.pending) return;
  const free = save.credits - total(save.bets);
  const amount = Math.min(save.chip, free);
  if (amount <= 0) return say("Not enough credits for another chip.");
  save.bets[key] = (save.bets[key] || 0) + amount;
  store();
  render();
}

function setBets(bets, message) {
  if (save.pending) return;
  if (total(bets) > save.credits) return say("Not enough credits for that bet.");
  save.bets = { ...bets };
  say(message);
  store();
  render();
}

function spin() {
  if (save.pending) return;
  if (save.credits <= 0) {
    save.credits = START;
    save.bets = {};
    say("You top up to 1000 credits.");
    store();
    return render();
  }
  const stake = total(save.bets);
  if (!stake) return say("Place a bet first.");
  const n = Math.floor(Math.random() * 37);
  save.pending = { n, bets: save.bets };
  save.last = { ...save.bets };
  save.credits -= stake;
  store();
  showResult(null);
  $("resultName").textContent = "NO MORE BETS";
  say(`No more bets. ${stake} credits on the table.`);
  render();
  $("ball").style.transition = "transform 300ms ease-out";
  $("ball").style.transform = "translateY(-87px)";
  wheelAngle += 1440 + Math.random() * 360;
  const target = ORDER.indexOf(n) * STEP + wheelAngle;
  ballAngle -= 2520;
  ballAngle -= ((ballAngle - target) % 360 + 360) % 360;
  turn(DURATION, DURATION, 87);
  $("ball").style.transition = `transform 1200ms cubic-bezier(0.5, 0, 0.7, 1.4) ${DURATION - 1700}ms`;
  $("ball").style.transform = "translateY(-59px)";
  timer = setTimeout(resolve, DURATION + 100);
}

function resolve() {
  const { n, bets } = save.pending;
  const stake = total(bets);
  const paid = payout(bets, n);
  const net = paid - stake;
  save.credits += paid;
  save.spins++;
  if (net > 0) save.won++;
  if (net) {
    const chance = ORDER.filter(x => payout(bets, x) > stake).length / ORDER.length;
    save.elo += Math.round(HOUSE_ELO_K * ((net > 0 ? 1 : 0) - chance));
  }
  save.peak = Math.max(save.peak, save.elo);
  save.biggestWin = Math.max(save.biggestWin, net);
  save.log = [...save.log, { t: Date.now(), e: save.elo }].slice(-2000);
  save.numbers = [n, ...save.numbers].slice(0, 12);
  save.history = [{ n, stake, net, t: Date.now() }, ...save.history].slice(0, 30);
  save.bets = {};
  save.pending = null;
  showResult(n);
  say(`${n} ${color(n)}. ${net > 0 ? `You win ${net}.` : net < 0 ? `You lose ${-net}.` : "You break even."}`);
  store();
  render();
}

function render() {
  const spinning = Boolean(save.pending);
  const bets = spinning ? save.pending.bets : save.bets;
  const stake = total(bets);
  const broke = !spinning && save.credits <= 0;
  all("#layout button").forEach(button => {
    const key = button.dataset.bet;
    button.querySelector(".stake")?.remove();
    button.classList.toggle("hit", !spinning && shownNumber !== null && rule(key).wins(shownNumber));
    if (bets[key]) button.insertAdjacentHTML("beforeend", `<span class="stake">${bets[key]}</span>`);
  });
  $("layout").classList.toggle("locked", spinning);
  $("chips").innerHTML = Object.entries(CHIPS).map(([value, shade]) => `<button data-chip="${value}" class="${Number(value) === save.chip ? "on" : ""}" style="--color:${shade}">${value}</button>`).join("");
  $("slider").value = save.chip;
  $("chipValue").textContent = save.chip;
  $("totalBet").textContent = stake;
  $("clear").disabled = spinning || !stake;
  $("repeat").disabled = spinning || !total(save.last) || total(save.last) > save.credits;
  $("double").disabled = spinning || !stake || stake * 2 > save.credits;
  $("spin").disabled = spinning || (!broke && !stake);
  $("spin").textContent = broke ? "Top up to 1000 credits" : spinning ? "Spinning…" : "Spin";
  $("newTable").disabled = spinning;
  $("recent").innerHTML = save.numbers.slice(0, 8).map(n => `<span class="num ${color(n)}">${n}</span>`).join("");
  renderSide();
}

function renderSide() {
  const winRate = save.spins ? Math.round(save.won / save.spins * 100) : 0;
  const rows = list => list.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("");
  $("spinNo").textContent = save.spins;
  $("badge").textContent = `${save.elo} ELO · ${save.credits} credits`;
  $("stats").innerHTML = rows([["ELO", save.elo], ["Win rate", winRate + "%"], ["Best Win", save.biggestWin], ["Session", signed(save.elo - sessionElo) + " ELO"], ["Credits", save.credits]]);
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
  $("feed").innerHTML = tab === "history" ? save.history.map(h => item(`<span class="num ${color(h.n)}">${h.n}</span>`, `${h.stake} (${signed(h.net)}) · ${ago(h.t)}`)).join("") || item("No spins yet", "")
    : tab === "chat" ? chat.map(text => `<li>${text}</li>`).join("") || item("No messages yet", "")
    : [["Spins played", save.spins], ["Spins won", save.won], ["Win rate", winRate + "%"], ["Biggest win", save.biggestWin], ["Peak ELO", save.peak]].map(r => item(...r)).join("");
}

function infoHTML(type) {
  const list = items => `<ul>${items.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join("")}</ul>`;
  if (type === "board") {
    const players = [{ name: "You", elo: save.elo }, ...rivals].sort((a, b) => b.elo - a.elo);
    return "<h2>Leaderboard</h2>" + list(players.map(p => [p.name, p.elo]));
  }
  return "<h2>European Roulette</h2>"
    + "<p class=\"muted\">Pick a chip, tap one or more fields, then spin. The wheel has 37 pockets, numbered 0 to 36.</p>"
    + "<h3>Payouts</h3>"
    + list([["Straight Up (one number)", "35:1"], ["1st / 2nd / 3rd 12", "2:1"], ["Column (2:1 field)", "2:1"], ["Red / Black", "1:1"], ["Even / Odd", "1:1"], ["1–18 / 19–36", "1:1"]])
    + "<h3>Rules</h3>"
    + list([["Zero", "All outside bets lose"], ["Winning bet", "Stake returned plus payout"], ["House edge", "2.7%"], ["ELO", "Riskier bets move it more when won"]]);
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
  if (data.bet) place(data.bet);
  if (data.chip) {
    save.chip = Number(data.chip);
    store();
    render();
  }
  if (data.info) {
    $("infoBody").innerHTML = infoHTML(data.info);
    $("info").showModal();
  }
});

$("slider").oninput = event => {
  save.chip = Number(event.target.value);
  store();
  render();
};
$("clear").onclick = () => setBets({}, "Bets cleared.");
$("repeat").onclick = () => setBets(save.last, "Last bet repeated.");
$("double").onclick = () => setBets(Object.fromEntries(Object.entries(save.bets).map(([key, amount]) => [key, amount * 2])), "Bets doubled.");
$("spin").onclick = spin;
$("newTable").onclick = () => {
  if (save.pending) return;
  Object.assign(save, { bets: {}, last: {}, numbers: [] });
  chat = [];
  showResult(null);
  say("New table. Place your bets.");
  store();
  render();
};
$("close").onclick = () => $("info").close();
$("reset").onclick = () => {
  if (!confirm("Reset all progress to 1000 credits?")) return;
  clearTimeout(timer);
  try {
    localStorage.removeItem(KEY);
  } catch {}
  location.reload();
};

buildWheel();
buildLayout();
showResult(null);
say("Place your bets.");
if (save.pending) resolve();
if (save.numbers.length) {
  ballAngle = ORDER.indexOf(save.numbers[0]) * STEP;
  turn(0, 0, 59);
  showResult(save.numbers[0]);
}
render();