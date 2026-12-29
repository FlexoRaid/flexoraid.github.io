const $ = id => document.getElementById(id);
const fallback = { name: "Berlin", lat: 52.52, lon: 13.405 };
let current;
let request = 0;
let choice = 0;
let searchRun = 0;
let searchTimer;
let zone = "UTC";

async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(response.status);
  return response.json();
}

const format = (seconds, options) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: zone, ...options }).format(seconds * 1000);
const clock = seconds => format(seconds, { hour: "2-digit", minute: "2-digit" });
const degrees = value => `${Math.round(value)}°`;
const clamp = (value, min = 0, max = 100) => Math.min(max, Math.max(min, value));
const compassName = angle => ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][Math.round(angle / 45) % 8];

function describe(code, day) {
  if (code === 0) return [day ? "Sunny" : "Clear", day ? "☀️" : "🌙", "clear"];
  if (code === 1) return ["Mostly Clear", day ? "🌤️" : "🌙", "clear"];
  if (code === 2) return ["Partly Cloudy", day ? "⛅" : "☁️", "partly"];
  if (code === 3) return ["Overcast", "☁️", "cloudy"];
  if (code <= 48) return ["Fog", "🌫️", "fog"];
  if (code <= 57) return ["Drizzle", "🌦️", "rain"];
  if (code <= 67) return ["Rain", "🌧️", "rain"];
  if (code <= 77) return ["Snow", "🌨️", "snow"];
  if (code <= 82) return ["Rain Showers", "🌦️", "rain"];
  if (code <= 86) return ["Snow Showers", "🌨️", "snow"];
  return ["Thunderstorm", "⛈️", "storm"];
}

const chance = value => (value >= 10 ? `${value}%` : "");
const scale = (percent, gradient) =>
  `<div class="scale" style="background:linear-gradient(90deg,${gradient})"><i style="left:${clamp(percent)}%"></i></div>`;
const tempColor = t => `hsl(${clamp(210 - (t + 5) * 5.5, 5, 220)} 90% 62%)`;

async function load(place, note = "") {
  const id = ++request;
  current = { ...place, note };
  $("status").textContent = "Loading weather…";
  const position = `latitude=${place.lat}&longitude=${place.lon}&timezone=auto`;
  const weatherURL = `https://api.open-meteo.com/v1/forecast?${position}&timeformat=unixtime&forecast_days=9` +
    "&current=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,is_day,weather_code,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m,visibility,uv_index" +
    "&hourly=temperature_2m,weather_code,precipitation_probability,is_day" +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max,uv_index_max";
  const airURL = `https://air-quality-api.open-meteo.com/v1/air-quality?${position}&current=european_aqi`;
  try {
    const [weather, air] = await Promise.all([getJSON(weatherURL), getJSON(airURL).catch(() => null)]);
    if (id !== request) return;
    zone = weather.timezone;
    render(place.name, weather, air?.current?.european_aqi);
    $("status").textContent = note;
    $("app").hidden = false;
  } catch {
    if (id !== request) return;
    $("app").hidden = true;
    $("status").textContent = "Couldn't load weather data. Check your connection and search again.";
  }
}

function render(name, data, aqi) {
  const { current: now, hourly, daily } = data;
  const [text, , scene] = describe(now.weather_code, now.is_day);
  const golden = [daily.sunrise[0], daily.sunset[0]].some(t => Math.abs(Date.now() / 1000 - t) < 2700);
  $("place").textContent = name;
  $("temp").textContent = degrees(now.temperature_2m);
  $("condition").textContent = text;
  $("range").textContent = `H: ${degrees(daily.temperature_2m_max[0])}\u2002L: ${degrees(daily.temperature_2m_min[0])}`;
  setScene(scene, now.is_day ? "day" : "night", golden);
  renderHours(now, hourly);
  renderDays(now, daily);
  renderDetails(now, daily, aqi);
  renderSun(daily.sunrise[0], daily.sunset[0]);
  renderWind(now);
}

function renderHours(now, hourly) {
  const start = Math.max(0, hourly.time.findIndex(t => t + 3600 > Date.now() / 1000));
  $("hours").innerHTML = hourly.time.slice(start, start + 24).map((t, offset) => {
    const i = start + offset;
    const code = offset ? hourly.weather_code[i] : now.weather_code;
    const day = offset ? hourly.is_day[i] : now.is_day;
    return `<div class="hour">
      <span>${offset ? format(t, { hour: "2-digit" }) : "Now"}</span>
      <div><span class="icon">${describe(code, day)[1]}</span><span class="rainchance">${chance(hourly.precipitation_probability[i])}</span></div>
      <span>${degrees(offset ? hourly.temperature_2m[i] : now.temperature_2m)}</span>
    </div>`;
  }).join("");
  $("hours").scrollLeft = 0;
}

function renderDays(now, daily) {
  const min = Math.min(...daily.temperature_2m_min);
  const span = Math.max(...daily.temperature_2m_max) - min || 1;
  const percent = t => clamp((t - min) / span * 100);
  $("days").innerHTML = daily.time.map((t, i) => {
    const low = daily.temperature_2m_min[i];
    const high = daily.temperature_2m_max[i];
    const [text, icon] = describe(daily.weather_code[i], 1);
    const dot = i ? "" : `<i style="left:${percent(now.temperature_2m)}%"></i>`;
    return `<li>
      <span>${i ? format(t + 43200, { weekday: "short" }) : "Today"}</span>
      <div title="${text}"><span class="icon">${icon}</span><span class="rainchance">${chance(daily.precipitation_probability_max[i])}</span></div>
      <span class="low">${degrees(low)}</span>
      <div class="bar"><span class="fill" style="left:${percent(low)}%;width:${percent(high) - percent(low)}%;background:linear-gradient(90deg,${tempColor(low)},${tempColor((low + high) / 2)},${tempColor(high)})"></span>${dot}</div>
      <span>${degrees(high)}</span>
    </li>`;
  }).join("");
}

function renderDetails(now, daily, aqi) {
  const spectrum = "#34c759,#ffd60a,#ff9f0a,#ff453a,#bf5af2";
  if (aqi == null) {
    $("air").innerHTML = `<p>No data is available for this location right now.</p>`;
  } else {
    const rating = ["Good", "Fair", "Moderate", "Poor", "Very Poor", "Extremely Poor"][clamp(Math.ceil(aqi / 20) - 1, 0, 5)];
    $("air").innerHTML = `<div class="value">${Math.round(aqi)}</div><div class="label">${rating}</div>
      <div class="bottom">${scale(aqi, spectrum)}<p>European Air Quality Index</p></div>`;
  }

  const uv = Math.round(now.uv_index);
  const risk = uv < 3 ? "Low" : uv < 6 ? "Moderate" : uv < 8 ? "High" : uv < 11 ? "Very High" : "Extreme";
  $("uv").innerHTML = `<div class="value">${uv}</div><div class="label">${risk}</div>
    <div class="bottom">${scale(uv / 11 * 100, spectrum)}<p>Today's peak: ${Math.round(daily.uv_index_max[0])}</p></div>`;

  const difference = now.apparent_temperature - now.temperature_2m;
  const hint = difference <= -2 ? "Feels colder than it actually is." :
    difference >= 2 ? "Feels warmer than it actually is." : "Similar to the actual temperature.";
  $("feels").innerHTML = `<div class="value">${degrees(now.apparent_temperature)}</div><p class="bottom">${hint}</p>`;

  $("humidity").innerHTML = `<div class="value">${Math.round(now.relative_humidity_2m)}%</div>
    <p class="bottom">The dew point is ${degrees(now.dew_point_2m)} right now.</p>`;

  const km = now.visibility / 1000;
  const view = km >= 20 ? "Excellent visibility." : km >= 10 ? "Good visibility." :
    km >= 4 ? "Slightly reduced visibility." : km >= 1 ? "Poor visibility." : "Very poor visibility, drive carefully.";
  $("visibility").innerHTML = `<div class="value">${km.toLocaleString("en-GB", { maximumFractionDigits: km < 10 ? 1 : 0 })} km</div>
    <p class="bottom">${view}</p>`;

  const pressure = Math.round(now.pressure_msl);
  const tendency = pressure < 1005 ? "Low pressure" : pressure > 1022 ? "High pressure" : "Normal pressure";
  $("pressure").innerHTML = `<div class="value">${pressure}</div><div class="label">hPa</div>
    <div class="bottom">${scale((pressure - 960) / 100 * 100, "#64d2ff,#fff,#ff9f0a")}<p>${tendency}</p></div>`;
}

function renderSun(rise, set) {
  const time = Date.now() / 1000;
  const length = clamp(set - rise, 0, 86400);
  const start = (rise + set) / 2 - 43200;
  const edge = Math.cos(Math.PI * length / 86400);
  const point = fraction => [fraction * 200, 80 - 36 * (Math.cos(2 * Math.PI * (fraction - 0.5)) - edge)];
  const path = Array.from({ length: 97 }, (_, i) => point(i / 96).join(",")).join(" ");
  const [x, y] = point((((time - start) / 86400) % 1 + 1) % 1);
  const up = time >= rise && time < set;
  const state = up ? "Sun is above the horizon" : time < rise ? "Sun has not risen yet" : "Sun has set";
  $("sun").innerHTML = `<svg viewBox="-8 0 216 160" role="img" aria-label="${state}">
      <polyline points="${path}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>
      <line x1="-8" y1="80" x2="208" y2="80" stroke="#fff" stroke-opacity=".6"/>
      <circle cx="${x}" cy="${y}" r="7" fill="${up ? "#ffd60a" : "#56627a"}" stroke="#fff" stroke-width="2"/>
    </svg>
    <p>${state}</p>
    <p class="bottom">Sunrise: ${clock(rise)}<br>Sunset: ${clock(set)}</p>`;
}

function renderWind(now) {
  const angle = now.wind_direction_10m;
  const ticks = Array.from({ length: 36 }, (_, i) =>
    `<line x1="60" y1="3" x2="60" y2="9" stroke="#fff" stroke-opacity=".4" transform="rotate(${i * 10} 60 60)"/>`).join("");
  $("wind").innerHTML = `<svg viewBox="0 0 120 120" role="img" aria-label="Wind from ${compassName(angle)}">
      ${ticks}
      <g font-size="11" font-weight="700" text-anchor="middle">
        <text x="60" y="22">N</text><text x="104" y="64">E</text><text x="60" y="106">S</text><text x="16" y="64">W</text>
      </g>
      <g transform="rotate(${angle} 60 60)">
        <line x1="60" y1="104" x2="60" y2="20" stroke="#fff" stroke-width="2"/>
        <path d="M60 8 L54 23 L66 23 Z"/>
      </g>
      <circle cx="60" cy="60" r="23" fill="#243b5a"/>
      <text x="60" y="62" font-size="18" text-anchor="middle">${Math.round(now.wind_speed_10m)}</text>
      <text x="60" y="74" font-size="9" text-anchor="middle">km/h</text>
    </svg>
    <p class="bottom">From ${compassName(angle)} (${Math.round(angle)}°)<br>Gusts: ${Math.round(now.wind_gusts_10m)} km/h</p>`;
}

function locate() {
  const mine = ++choice;
  request++;
  $("status").textContent = "Finding your location…";
  const useFallback = () => {
    if (mine === choice) load(fallback, "Location unavailable. Showing Berlin.");
  };
  if (!navigator.geolocation) return useFallback();
  let settled = false;
  const timer = setTimeout(useFallback, 12000);
  navigator.geolocation.getCurrentPosition(async ({ coords }) => {
    clearTimeout(timer);
    settled = true;
    const lat = coords.latitude;
    const lon = coords.longitude;
    let name = "My Location";
    try {
      const info = await getJSON(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
      name = info.locality || info.city || info.principalSubdivision || name;
    } catch {}
    if (mine === choice) load({ name, lat, lon });
  }, () => {
    clearTimeout(timer);
    if (!settled) useFallback();
  }, { timeout: 10000, maximumAge: 300000 });
}

function choose(city) {
  choice++;
  searchRun++;
  clearTimeout(searchTimer);
  $("results").hidden = true;
  $("query").value = "";
  $("query").blur();
  load({ name: city.name, lat: city.latitude, lon: city.longitude });
}

function addResult(label, action) {
  const item = document.createElement("li");
  if (action) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.onclick = action;
    item.append(button);
  } else {
    item.className = "empty";
    item.textContent = label;
  }
  $("results").append(item);
}

async function search(query) {
  const run = ++searchRun;
  let cities = [];
  let message = "No city found";
  try {
    const data = await getJSON(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=6&language=en`);
    cities = data.results || [];
  } catch {
    message = "Search is unavailable right now";
  }
  if (run !== searchRun) return;
  $("results").replaceChildren();
  cities.forEach(city => addResult([city.name, city.admin1, city.country].filter(Boolean).join(", "), () => choose(city)));
  if (!cities.length) addResult(message);
  $("results").hidden = false;
}

$("query").addEventListener("input", event => {
  clearTimeout(searchTimer);
  searchRun++;
  $("results").hidden = true;
  $("results").replaceChildren();
  const query = event.target.value.trim();
  if (query.length > 1) searchTimer = setTimeout(search, 300, query);
});

$("query").addEventListener("keydown", event => {
  if (event.key === "Enter") $("results").querySelector("button")?.click();
  if (event.key === "Escape") $("results").hidden = true;
});

document.addEventListener("click", event => {
  if (!event.target.closest(".search")) $("results").hidden = true;
});

$("locate").addEventListener("click", locate);

const canvas = $("sky");
const context = canvas.getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let sceneName = "clear";
let timeName = "day";
let goldenHour = false;
let particles = [];
let layers = [];
let previous = 0;
let resizeTimer;

function setScene(scene, time, golden) {
  if (scene === sceneName && time === timeName && golden === goldenHour) return;
  sceneName = scene;
  timeName = time;
  goldenHour = golden;
  document.body.className = `${scene} ${time}${golden ? " golden" : ""}`;
  buildSky();
}

function hash(x, y, seed) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function noise(x, y, period, seed) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const left = ((ix % period) + period) % period;
  const right = (left + 1) % period;
  const top = hash(left, iy, seed) * (1 - sx) + hash(right, iy, seed) * sx;
  const bottom = hash(left, iy + 1, seed) * (1 - sx) + hash(right, iy + 1, seed) * sx;
  return top * (1 - sy) + bottom * sy;
}

function fractal(u, v, frequency, seed) {
  let sum = 0;
  let amplitude = 0.5;
  for (let octave = 0; octave < 6; octave++) {
    const f = frequency << octave;
    sum += amplitude * noise(u * f, v * f, f, seed + octave);
    amplitude *= 0.5;
  }
  return sum / 0.984;
}

function cloudColors() {
  if (["rain", "storm"].includes(sceneName)) {
    return timeName === "day" ? [[143, 156, 176], [45, 55, 74]] : [[82, 94, 120], [23, 29, 45]];
  }
  if (goldenHour) return [[255, 213, 168], [128, 94, 134]];
  if (timeName === "night") return [[100, 116, 154], [24, 32, 57]];
  if (["cloudy", "fog", "snow"].includes(sceneName)) return [[228, 233, 240], [105, 121, 142]];
  return [[255, 255, 255], [137, 170, 209]];
}

function makeLayer(frequency, threshold, seed, opacity, speed) {
  const w = 512;
  const h = 288;
  const layer = {
    image: document.createElement("canvas"),
    width: Math.round(Math.max(innerWidth, 900) * 1.5),
    height: Math.round(innerHeight * 0.9),
    speed
  };
  layer.image.width = w;
  layer.image.height = h;
  const stretch = layer.height / layer.width * 1.8;
  const density = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h * stretch;
      const warpX = (noise(u * 12, v * 12, 12, seed + 20) - 0.5) * 0.07;
      const warpY = (noise(u * 12, v * 12, 12, seed + 30) - 0.5) * 0.07;
      const amount = clamp((fractal(u + warpX, v + warpY, frequency, seed) - threshold) / 0.25, 0, 1);
      density[y * w + x] = amount * amount * (3 - 2 * amount) * clamp((1 - y / h) / 0.4, 0, 1);
    }
  }
  const painter = layer.image.getContext("2d");
  const pixels = painter.createImageData(w, h);
  const [lit, shadow] = cloudColors();
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const near = density[Math.max(0, y - 6) * w + x];
      const far = density[Math.max(0, y - 18) * w + x];
      const light = clamp(0.75 + (density[i] - near) * 1.8 - far * 0.45, 0, 1);
      for (let c = 0; c < 3; c++) pixels.data[i * 4 + c] = shadow[c] + (lit[c] - shadow[c]) * light;
      pixels.data[i * 4 + 3] = density[i] * opacity * 255;
    }
  }
  painter.putImageData(pixels, 0, 0);
  return layer;
}

function buildSky() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  const amount = clamp(innerWidth / 1200, 0.4, 1.5);
  const add = (type, count) => {
    for (let i = 0; i < count * amount; i++) {
      particles.push({ type, x: Math.random() * canvas.width, y: Math.random() * canvas.height, size: Math.random() });
    }
  };
  particles = [];
  if (timeName === "night" && ["clear", "partly", "cloudy"].includes(sceneName)) add("star", 220);
  if (["rain", "storm"].includes(sceneName)) add("rain", 140);
  if (sceneName === "snow") add("snow", 120);
  const threshold = { clear: 0.63, partly: 0.52, cloudy: 0.39, fog: 0.37, rain: 0.37, storm: 0.34, snow: 0.41 }[sceneName];
  layers = [
    makeLayer(3, threshold, 11, 0.85, 6),
    makeLayer(6, threshold + 0.05, 47, 0.6, 14)
  ];
}

function circle(x, y, radius, color) {
  context.fillStyle = color;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();
}

function draw(timestamp) {
  const step = still ? 0 : Math.min((timestamp - previous) / 16.7, 3);
  const seconds = still ? 0 : timestamp / 1000;
  previous = timestamp;
  const { width, height } = canvas;
  context.clearRect(0, 0, width, height);
  for (const p of particles) {
    if (p.type !== "star" || Math.hypot(p.x - (width - 86), p.y - 82) < 48) continue;
    const tint = ["255,255,255", "185,208,255", "255,229,195"][Math.floor(p.x) % 3];
    const radius = 0.35 + p.size ** 4 * 1.5;
    const alpha = 0.3 + p.size * 0.3 + 0.35 * Math.sin(seconds * (0.5 + p.size * 1.5) + p.y);
    circle(p.x, p.y, radius, `rgba(${tint},${alpha})`);
    if (p.size > 0.9) circle(p.x, p.y, radius * 3.5, `rgba(${tint},${alpha * 0.12})`);
  }
  for (const layer of layers) {
    const shift = Math.round((seconds * layer.speed) % layer.width);
    context.drawImage(layer.image, -shift, 0, layer.width, layer.height);
    context.drawImage(layer.image, layer.width - shift, 0, layer.width, layer.height);
  }
  for (const p of particles) {
    if (p.type === "star") continue;
    if (p.type === "rain") {
      p.y += (10 + p.size * 7) * step;
      p.x -= (2 + p.size * 1.4) * step;
      context.strokeStyle = `rgba(190,220,255,${0.18 + p.size * 0.25})`;
      context.beginPath();
      context.moveTo(p.x, p.y);
      context.lineTo(p.x - 4, p.y + 14 + p.size * 10);
      context.stroke();
    } else {
      p.y += (0.4 + p.size) * step;
      p.x += Math.sin(seconds + p.size * 20) * 0.45 * step;
      circle(p.x, p.y, 1 + p.size * 2.5, `rgba(255,255,255,${0.45 + p.size * 0.4})`);
    }
    if (p.y > height) {
      p.y = -20;
      p.x = Math.random() * width;
    }
    if (p.x < -20) p.x = width;
    if (p.x > width + 20) p.x = 0;
  }
  requestAnimationFrame(draw);
}

addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(buildSky, 200);
});
setInterval(() => current && load(current, current.note), 600000);
buildSky();
requestAnimationFrame(draw);
locate();