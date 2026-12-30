const CONFIG = {
  timezone: 'Europe/Berlin',
  birth: { year: 2009, month: 7, day: 22, hour: 12, minute: 0, second: 0 },
  github: { user: 'FlexoRaid' },
  chess: { user: 'Jonatanp0', archiveMonths: 3, gameLimit: 8, sparkPoints: 30 },
  status: {
    mode: 'lanyard',
    manualOnline: false,
    desktopOnly: true,
    schedule: {
      0: [['12:00', '22:00']],
      1: [['16:00', '22:00']],
      2: [['16:00', '22:00']],
      3: [['16:00', '22:00']],
      4: [['16:00', '22:00']],
      5: [['15:00', '23:00']],
      6: [['11:00', '23:00']]
    },
    lanyardUserId: '1235155106941632563',
    pollInterval: 30000
  }
};

const SOCIALS = [
  { name: 'GitHub', handle: 'FlexoRaid', href: 'https://github.com/FlexoRaid', icon: 'github' },
  { name: 'Chess.com', handle: 'Jonatanp0', href: 'https://www.chess.com/member/Jonatanp0', icon: 'chess' },
  { name: 'Instagram', handle: '@jonatanp_0', href: 'https://www.instagram.com/jonatanp_0', icon: 'instagram' },
  { name: 'Telegram', handle: '@jonatanp_0', href: 'https://t.me/jonatanp_0', icon: 'telegram' },
  { name: 'TikTok', handle: '@jonatanp_0', href: 'https://www.tiktok.com/@jonatanp_0', icon: 'tiktok' },
  { name: 'X', handle: '@jonatanp_0', href: 'https://x.com/jonatanp_0', icon: 'x' },
  { name: 'Email', handle: 'jonatanprzewlocki@gmail.com', href: 'mailto:jonatanprzewlocki@gmail.com', icon: 'mail' }
];

const SPOKEN_LANGUAGES = [
  { code: 'DE', name: 'Deutsch', level: 'Native', value: 100 },
  { code: 'EN', name: 'English', level: 'Fluent', value: 80 },
  { code: 'PL', name: 'Polski', level: 'Native', value: 100 },
  { code: 'RU', name: 'русский', level: 'Beginner', value: 7 }
];

const TECH_STACK = [
  { code: 'C++', name: 'C++', level: 'Learning', value: 15 },
  { code: 'HTML', name: 'HTML', level: 'Confident', value: 100 },
  { code: 'CSS', name: 'CSS', level: 'Confident', value: 100 },
  { code: 'JS', name: 'JavaScript', level: 'Intermediate', value: 50 },
  { code: 'PY', name: 'Python', level: 'Learning', value: 20 }
];

const strokeIcon = (paths) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

const ICONS = {
  github:
    '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
  chess: strokeIcon('<circle cx="12" cy="6.5" r="3"/><path d="M9.5 11.5h5M10.3 11.5C10.3 15 9.3 17 7.5 20.5h9c-1.8-3.5-2.8-5.5-2.8-9"/><path d="M6.5 20.5h11"/>'),
  instagram: strokeIcon('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor"/>'),
  telegram: strokeIcon('<path d="M21 4L3 11l6 2.3L11 20l3.2-4.3L19 19.5z"/><path d="M9 13.3L21 4"/>'),
  tiktok: strokeIcon('<path d="M14 3.5v11a3.6 3.6 0 1 1-3.6-3.6"/><path d="M14 3.5c.3 2.4 1.9 4 4.5 4.2"/>'),
  x: strokeIcon('<path d="M4.5 4.5l15 15M19.5 4.5l-15 15"/>'),
  mail: strokeIcon('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7.5l8 5.5 8-5.5"/>'),
  arrow: strokeIcon('<path d="M7 17L17 7M9 7h8v8"/>'),
  sitemap: strokeIcon('<rect x="9" y="3" width="6" height="5" rx="1.5"/><rect x="3" y="16" width="6" height="5" rx="1.5"/><rect x="15" y="16" width="6" height="5" rx="1.5"/><path d="M12 8v4M6 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/>'),
  globe: strokeIcon('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>'),
  teaching: '<img src="./icons/teaching.png" alt="" aria-hidden="true" style="width:100%; height:auto; object-fit:contain; filter:invert(1)" />',
  weather: '<img src="./icons/weather.png" alt="" aria-hidden="true" style="width:80%; height:auto; object-fit:contain; filter:invert(1)" />',
  saldo: '<img src="./icons/saldo.png" alt="" aria-hidden="true" style="width:80%; height:auto; object-fit:contain; filter:invert(1)" />',
  hyprforge: '<img src="./icons/hyprforge.png" alt="" aria-hidden="true" style="width:80%; height:auto; object-fit:contain; filter:invert(1)" />',
  poker: '<img src="./icons/poker.png" alt="" aria-hidden="true" style="width:80%; height:auto; object-fit:contain; filter:invert(1)" />',
  anime: '<img src="./icons/anime.png" alt="" aria-hidden="true" style="width:80%; height:auto; object-fit:contain; filter:invert(1)" />',
  bj: '<img src="./icons/bj.png" alt="" aria-hidden="true" style="width:80%; height:auto; object-fit:contain; filter:invert(1)" />',
  roulette: '<img src="./icons/roulette.png" alt="" aria-hidden="true" style="width:80%; height:auto; object-fit:contain; filter:invert(1)" />',
  slots: '<img src="./icons/slots.png" alt="" aria-hidden="true" style="width:80%; height:auto; object-fit:contain; filter:invert(1)" />',
};

const SITEMAPS = [
  { icon: 'teaching', name: 'Freeway', href: 'Freeway/freeway.html', newTab: true },
  { icon: 'weather', name: 'Weather', href: 'Weather/weather.html', newTab: true },
  { icon: 'anime', name: 'Anime', href: 'Anime/anime.html', newTab: false },
  { icon: 'poker', name: 'Poker', href: 'Poker/poker.html', newTab: true },
  { icon: 'bj', name: 'Blackjack', href: 'BJ/bj.html', newTab: true },
  { icon: 'roulette', name: 'Roulette', href: 'Roulette/roulette.html', newTab: true },
  { icon: 'slots', name: 'Slots', href: 'Slots/slots.html', newTab: true },
];

const PROJECTS = [
  { icon: 'saldo', name: 'saldo-cpp', href: 'https://github.com/FlexoRaid/saldo-cpp', newTab: true },
  { icon: 'hyprforge', name: 'hyprforge', href: 'https://github.com/FlexoRaid/hyprforge', newTab: true }
];

const MODE_ICONS = {
  rapid: strokeIcon('<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2M9.5 3h5"/>'),
  bullet: strokeIcon('<path d="M5 6l6 6-6 6M12.5 6l6 6-6 6"/>'),
  blitz: strokeIcon('<path d="M13 2.5L5 13.5h6.5L10.5 21.5l8-11H12z"/>'),
  puzzles: strokeIcon('<path d="M10 4.5a2 2 0 1 1 4 0V6h4v4h1.5a2 2 0 1 1 0 4H18v4h-4v-1.5a2 2 0 1 0-4 0V18H6v-4H4.5a2 2 0 1 1 0-4H6V6h4z"/>'),
  daily: strokeIcon('<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4"/>')
};

const MODES = [
  { key: 'chess_rapid', cls: 'rapid', label: 'Rapid' },
  { key: 'chess_bullet', cls: 'bullet', label: 'Bullet' },
  { key: 'chess_blitz', cls: 'blitz', label: 'Blitz' },
  { key: 'tactics', cls: 'puzzles', label: 'Puzzles' }
];

const sampleGame = (cls, control, white, black, whiteRating, blackRating, whiteResult, blackResult, moves, endTime, accuracies) => ({
  url: 'https://www.chess.com/member/Jonatanp0',
  time_class: cls,
  time_control: control,
  rules: 'chess',
  end_time: endTime,
  moves,
  accuracies,
  white: { username: white, rating: whiteRating, result: whiteResult },
  black: { username: black, rating: blackRating, result: blackResult }
});

const CHESS_FALLBACK = {
  stats: {
    chess_rapid: { last: { rating: 1184 } },
    chess_bullet: { last: { rating: 962 } },
    chess_blitz: { last: { rating: 1047 } },
    tactics: { highest: { rating: 1712, date: 1790000000 }, lowest: { rating: 1105, date: 1700000000 } }
  },
  games: [
    sampleGame('bullet', '60', 'Jonatanp0', 'Sample_Player_1', 962, 958, 'win', 'timeout', 41, 1797500000, { white: 78.4, black: 61.2 }),
    sampleGame('bullet', '60', 'Sample_Player_2', 'Jonatanp0', 975, 951, 'win', 'checkmated', 36, 1797490000, null),
    sampleGame('blitz', '180+2', 'Jonatanp0', 'Sample_Player_3', 1047, 1062, 'resigned', 'win', 29, 1797400000, { white: 64.9, black: 82.3 }),
    sampleGame('blitz', '300', 'Sample_Player_4', 'Jonatanp0', 1031, 1040, 'timeout', 'win', 52, 1797300000, { white: 70.1, black: 74.8 }),
    sampleGame('rapid', '600', 'Jonatanp0', 'Sample_Player_5', 1184, 1170, 'win', 'resigned', 33, 1797200000, { white: 81.6, black: 66.0 }),
    sampleGame('rapid', '600', 'Sample_Player_6', 'Jonatanp0', 1192, 1176, 'win', 'checkmated', 27, 1797100000, { white: 88.3, black: 59.4 }),
    sampleGame('rapid', '900+10', 'Jonatanp0', 'Sample_Player_7', 1181, 1188, 'agreed', 'agreed', 44, 1797000000, null),
    sampleGame('blitz', '180', 'Sample_Player_8', 'Jonatanp0', 1055, 1049, 'win', 'timeout', 48, 1796900000, null)
  ]
};

const DRAW_RESULTS = new Set(['agreed', 'repetition', 'stalemate', 'insufficient', '50move', 'timevsinsufficient']);

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

async function getJSON(url, timeout = 9000, headers = null) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, { signal: controller.signal, headers: headers || undefined });
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

const zonedFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: CONFIG.timezone,
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
  second: 'numeric',
  hourCycle: 'h23'
});

function zonedNow() {
  const parts = {};
  zonedFormatter.formatToParts(new Date()).forEach(({ type, value }) => {
    if (type !== 'literal') {
      parts[type] = Number(value);
    }
  });
  return parts;
}

function computeAge(now) {
  const birth = CONFIG.birth;
  let y = now.year - birth.year;
  let m = now.month - birth.month;
  let d = now.day - birth.day;
  let h = now.hour - birth.hour;
  let min = now.minute - birth.minute;
  let s = now.second - birth.second;

  if (s < 0) {
    s += 60;
    min -= 1;
  }
  if (min < 0) {
    min += 60;
    h -= 1;
  }
  if (h < 0) {
    h += 24;
    d -= 1;
  }
  if (d < 0) {
    d += new Date(Date.UTC(now.year, now.month - 1, 0)).getUTCDate();
    m -= 1;
  }
  if (m < 0) {
    m += 12;
    y -= 1;
  }
  return { y, m, d, h, min, s };
}

function initAge() {
  const parts = $$('[data-age-part]');
  const years = $$('[data-age-years]');
  if (!parts.length && !years.length) {
    return;
  }
  let timer = null;
  const tick = () => {
    const age = computeAge(zonedNow());
    parts.forEach((node) => {
      node.textContent = age[node.dataset.agePart];
    });
    years.forEach((node) => {
      node.textContent = age.y;
    });
    timer = setTimeout(tick, 1000 - (Date.now() % 1000) + 8);
  };
  tick();
  window.addEventListener('beforeunload', () => clearTimeout(timer), { once: true });
}

function applyStatus(online) {
  const label = online ? 'Online' : 'Offline';
  $$('[data-avatar]').forEach((node) => {
    node.dataset.status = online ? 'online' : 'offline';
  });
  $$('[data-status-dot]').forEach((node) => node.setAttribute('aria-label', label));
  $$('[data-status-pill]').forEach((node) => {
    node.dataset.status = online ? 'online' : 'offline';
  });
  $$('[data-status-text]').forEach((node) => {
    node.textContent = label;
  });
}

const toMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

function isScheduledOnline() {
  const now = zonedNow();
  const weekday = new Date(Date.UTC(now.year, now.month - 1, now.day)).getUTCDay();
  const current = now.hour * 60 + now.minute;
  return (CONFIG.status.schedule[weekday] || []).some(([from, to]) => {
    const start = toMinutes(from);
    const end = toMinutes(to);
    return end >= start ? current >= start && current < end : current >= start || current < end;
  });
}

function isLanyardPcOnline(data) {
  if (!data || data.discord_status === 'offline') {
    return false;
  }
  if (CONFIG.status.desktopOnly !== false) {
    return Boolean(data.active_on_discord_desktop || data.active_on_discord_web);
  }
  return true;
}

function getFallbackStatus() {
  if (CONFIG.status.mode === 'schedule' && CONFIG.status.schedule && Object.keys(CONFIG.status.schedule).length) {
    return isScheduledOnline();
  }
  return Boolean(CONFIG.status.manualOnline);
}

async function fetchLanyardStatus(userId) {
  const result = await getJSON(`https://api.lanyard.rest/v1/users/${encodeURIComponent(userId)}`, 6000);
  if (!result || !result.success || !result.data) {
    throw new Error('Lanyard lookup failed');
  }
  return isLanyardPcOnline(result.data);
}

function startLanyardSocket(userId, onStatusChange) {
  if (!('WebSocket' in window)) {
    return null;
  }

  let socket = null;
  let heartbeat = null;
  let reconnectTimer = null;
  let closed = false;

  const cleanup = () => {
    clearInterval(heartbeat);
    heartbeat = null;
    if (socket) {
      socket.onopen = null;
      socket.onmessage = null;
      socket.onclose = null;
      socket.onerror = null;
      if (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING) {
        socket.close();
      }
      socket = null;
    }
  };

  const connect = () => {
    if (closed) {
      return;
    }
    cleanup();
    socket = new WebSocket('wss://api.lanyard.rest/socket');

    socket.onmessage = (event) => {
      let payload = null;
      try {
        payload = JSON.parse(event.data);
      } catch {
        return;
      }

      if (payload.op === 1 && payload.d && typeof payload.d.heartbeat_interval === 'number') {
        socket.send(JSON.stringify({ op: 2, d: { subscribe_to_id: userId } }));
        heartbeat = setInterval(() => {
          if (socket && socket.readyState === WebSocket.OPEN) {
            socket.send(JSON.stringify({ op: 3 }));
          }
        }, payload.d.heartbeat_interval);
      } else if (payload.op === 0 && payload.d && typeof payload.d.discord_status === 'string') {
        onStatusChange(isLanyardPcOnline(payload.d));
      }
    };

    socket.onclose = () => {
      clearInterval(heartbeat);
      heartbeat = null;
      if (!closed) {
        reconnectTimer = setTimeout(connect, 5000);
      }
    };

    socket.onerror = () => {
      if (socket) {
        socket.close();
      }
    };
  };

  connect();

  return () => {
    closed = true;
    clearTimeout(reconnectTimer);
    cleanup();
  };
}

function initStatus() {
  const { mode, manualOnline, lanyardUserId, pollInterval } = CONFIG.status;

  if (mode === 'schedule') {
    applyStatus(isScheduledOnline());
    setInterval(() => applyStatus(isScheduledOnline()), 60000);
    return;
  }

  if (mode === 'lanyard') {
    if (!lanyardUserId) {
      applyStatus(false);
      return;
    }

    let hasLiveStatus = false;
    const poll = async () => {
      try {
        const online = await fetchLanyardStatus(lanyardUserId);
        hasLiveStatus = true;
        applyStatus(online);
      } catch {
        if (!hasLiveStatus) {
          applyStatus(getFallbackStatus());
        }
      }
    };

    poll();
    const interval = setInterval(poll, Math.max(5000, Number(pollInterval) || 30000));
    const stopSocket = startLanyardSocket(lanyardUserId, (online) => {
      hasLiveStatus = true;
      applyStatus(online);
    });

    window.addEventListener(
      'beforeunload',
      () => {
        clearInterval(interval);
        if (stopSocket) {
          stopSocket();
        }
      },
      { once: true }
    );
    return;
  }

  applyStatus(Boolean(manualOnline));
}

function initNav() {
  const header = $('.site-header');
  const toggle = $('.nav-toggle');
  const nav = $('#site-nav');
  if (!header || !toggle || !nav) {
    return;
  }

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.dataset.open = String(open);
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      setOpen(false);
    }
  });
  document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) {
      setOpen(false);
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setOpen(false);
    }
  });
  window.matchMedia('(min-width: 761px)').addEventListener('change', () => setOpen(false));

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initReveal() {
  const items = $$('.reveal');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduceMotion) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
  );
  items.forEach((item) => observer.observe(item));
}

function initAvatars() {
  $$('.avatar img').forEach((image) => {
    const hide = () => {
      image.hidden = true;
    };
    image.addEventListener('error', hide);
    if (image.complete && image.naturalWidth === 0) {
      hide();
    }
  });
}

function initFooter() {
  $$('[data-year]').forEach((node) => {
    node.textContent = new Date().getFullYear();
  });
}

function renderSocials() {
  $$('[data-socials]').forEach((container) => {
    container.innerHTML = SOCIALS.map((item) => {
      const external = item.href.startsWith('http');
      return `
        <a class="social glass" href="${escapeHtml(item.href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>
          <span class="social__icon">${ICONS[item.icon] || ''}</span>
          <span class="social__text">
            <span class="social__name">${escapeHtml(item.name)}</span>
            <span class="social__handle" style="display:block">${escapeHtml(item.handle)}</span>
          </span>
          <span class="social__arrow">${ICONS.arrow}</span>
        </a>`;
    }).join('');
  });
}

function renderLinkList(list, containerSelector, emptySelector) {
  const container = $(containerSelector);
  const empty = $(emptySelector);
  if (!container) {
    return;
  }

  const items = Array.isArray(list) ? list.filter((item) => item && item.name && item.href) : [];
  if (!items.length) {
    container.innerHTML = '';
    container.hidden = true;
    container.style.display = 'none';
    if (empty) {
      empty.hidden = false;
      empty.style.display = '';
    }
    return;
  }

  if (empty) {
    empty.hidden = true;
    empty.style.display = 'none';
  }
  container.hidden = false;
  container.style.display = '';
  container.innerHTML = `
    <ul class="skills" style="display:grid;gap:12px">
      ${items.map((item) => {
        const external = /^https?:\/\//i.test(item.href) || Boolean(item.newTab);
        const icon = ICONS[item.icon] || item.icon || ICONS.sitemap;
        return `
          <li>
            <a class="skill glass" href="${escapeHtml(item.href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''} style="display:flex;align-items:center;gap:14px;text-decoration:none;color:inherit">
              <span class="skill__code" style="display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px">${icon}</span>
              <div class="skill__body" style="flex:1">
                <div class="skill__row">
                  <p class="skill__name">${escapeHtml(item.name)}</p>
                  <span class="social__arrow">${ICONS.arrow}</span>
                </div>
              </div>
            </a>
          </li>`;
      }).join('')}
    </ul>`;
}

function skillMarkup(item) {
  if (item.placeholder) {
    return `
      <li class="skill skill--placeholder">
        <span class="skill__code">${escapeHtml(item.code)}</span>
        <div class="skill__body">
          <p class="skill__name">${escapeHtml(item.name)}</p>
          <p class="skill__level">${escapeHtml(item.level)}</p>
        </div>
      </li>`;
  }
  return `
    <li class="skill" style="--value:${item.value}%">
      <span class="skill__code">${escapeHtml(item.code)}</span>
      <div class="skill__body">
        <div class="skill__row">
          <p class="skill__name">${escapeHtml(item.name)}</p>
          <p class="skill__level">${escapeHtml(item.level)}</p>
        </div>
        <div class="skill__bar" role="presentation"><span></span></div>
      </div>
    </li>`;
}

function renderSkills() {
  const spoken = $('[data-languages]');
  const tech = $('[data-tech]');
  if (spoken) {
    spoken.innerHTML = SPOKEN_LANGUAGES.map(skillMarkup).join('');
  }
  if (tech) {
    tech.innerHTML = TECH_STACK.map(skillMarkup).join('');
  }
}

const tooltip = document.createElement('div');
tooltip.className = 'tooltip';
tooltip.setAttribute('role', 'tooltip');
tooltip.hidden = true;
document.body.append(tooltip);

function showTooltip(target, text) {
  tooltip.textContent = text;
  tooltip.hidden = false;
  const rect = target.getBoundingClientRect();
  const width = tooltip.offsetWidth;
  const left = Math.max(8, Math.min(rect.left + rect.width / 2 - width / 2, window.innerWidth - width - 8));
  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${rect.top - tooltip.offsetHeight - 8}px`;
}

function hideTooltip() {
  tooltip.hidden = true;
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function renderHeatSkeleton(root) {
  const grid = $('[data-heat-grid]', root);
  const months = $('[data-heat-months]', root);
  months.innerHTML = '';
  months.style.setProperty('--weeks', 53);
  grid.innerHTML = Array.from({ length: 53 * 7 }, (_, index) => `<span class="heat__cell heat__cell--skeleton" style="animation-delay:${(index % 14) * 60}ms"></span>`).join('');
  $('[data-heat-status]', root).hidden = true;
  $('[data-heat-total]', root).innerHTML = '<span>Loading contributions…</span>';
  root.setAttribute('aria-busy', 'true');
}

function renderHeat(root, data) {
  const list = data.contributions;
  const grid = $('[data-heat-grid]', root);
  const months = $('[data-heat-months]', root);
  const first = new Date(`${list[0].date}T00:00:00Z`);
  const pad = first.getUTCDay();
  const weeks = Math.ceil((pad + list.length) / 7);

  const marks = [];
  let previousMonth = first.getUTCMonth();
  list.forEach((entry, index) => {
    const month = Number(entry.date.slice(5, 7)) - 1;
    if (month !== previousMonth) {
      marks.push({ week: Math.floor((pad + index) / 7), month });
      previousMonth = month;
    }
  });
  if (!marks.length || marks[0].week >= 3) {
    marks.unshift({ week: 0, month: first.getUTCMonth() });
  }

  months.style.setProperty('--weeks', weeks);
  months.innerHTML = marks.map((mark) => `<span style="grid-column:${mark.week + 1}">${MONTH_NAMES[mark.month]}</span>`).join('');

  const padding = '<span class="heat__cell heat__cell--empty"></span>'.repeat(pad);
  const cells = list
    .map((entry) => `<span class="heat__cell" data-level="${entry.level}" data-count="${entry.count}" data-date="${entry.date}"></span>`)
    .join('');
  grid.innerHTML = padding + cells;
  grid.setAttribute('role', 'img');
  grid.setAttribute('aria-label', `GitHub contribution calendar for ${CONFIG.github.user}`);

  const total = data.total && typeof data.total.lastYear === 'number' ? data.total.lastYear : list.reduce((sum, entry) => sum + entry.count, 0);
  $('[data-heat-total]', root).innerHTML = `${total.toLocaleString('en-US')} contributions <span>in the last year</span>`;
  $('[data-heat-status]', root).hidden = true;
  root.setAttribute('aria-busy', 'false');

  const scroller = $('[data-heat-scroll]', root);
  scroller.scrollLeft = scroller.scrollWidth;
}

function renderHeatError(root) {
  $('[data-heat-grid]', root).innerHTML = '';
  $('[data-heat-months]', root).innerHTML = '';
  $('[data-heat-total]', root).innerHTML = '<span>Contributions unavailable</span>';
  const status = $('[data-heat-status]', root);
  status.hidden = false;
  status.innerHTML = `
    <span>The contribution data could not be loaded right now.</span>
    <button class="btn btn--ghost btn--small" type="button" data-heat-retry>Try again</button>
    <a class="link" href="https://github.com/${encodeURIComponent(CONFIG.github.user)}" target="_blank" rel="noopener noreferrer">Open GitHub profile</a>`;
  $('[data-heat-retry]', status).addEventListener('click', () => loadContributions(root));
  root.setAttribute('aria-busy', 'false');
}

async function loadContributions(root) {
  renderHeatSkeleton(root);
  try {
    const data = await getJSON(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(CONFIG.github.user)}?y=last`);
    if (!data || !Array.isArray(data.contributions) || !data.contributions.length) {
      throw new Error('Unexpected contribution data');
    }
    renderHeat(root, data);
  } catch {
    renderHeatError(root);
  }
}

function initContributions() {
  const root = $('[data-heat]');
  if (!root) {
    return;
  }

  const grid = $('[data-heat-grid]', root);
  const describe = (cell) => {
    const count = Number(cell.dataset.count);
    const date = new Date(`${cell.dataset.date}T00:00:00Z`).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC'
    });
    return count === 0 ? `No contributions on ${date}` : `${count} contribution${count === 1 ? '' : 's'} on ${date}`;
  };

  grid.addEventListener('pointerover', (event) => {
    const cell = event.target.closest('.heat__cell[data-date]');
    if (cell) {
      showTooltip(cell, describe(cell));
    }
  });
  grid.addEventListener('pointerleave', hideTooltip);
  grid.addEventListener('click', (event) => {
    const cell = event.target.closest('.heat__cell[data-date]');
    if (cell) {
      showTooltip(cell, describe(cell));
    }
  });
  $('[data-heat-scroll]', root).addEventListener('scroll', hideTooltip, { passive: true });
  window.addEventListener('scroll', hideTooltip, { passive: true });

  loadContributions(root);
}

function sparkline(values, gradientId, tone) {
  const points = values.length > 1 ? values : [values[0] ?? 0, values[0] ?? 0];
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min;
  const coords = points.map((value, index) => [
    (index / (points.length - 1)) * 100,
    span === 0 ? 16 : 4 + (1 - (value - min) / span) * 24
  ]);
  const line = coords.map(([x, y], index) => `${index ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`).join(' ');
  return `
    <svg class="spark spark--${tone}" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="${gradientId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="currentColor" stop-opacity="0.35"/>
          <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <path d="${line} L100 32 L0 32 Z" fill="url(#${gradientId})"/>
      <path d="${line}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
    </svg>`;
}

function trendMarkup(diff) {
  if (diff === null) {
    return '';
  }
  if (diff > 0) {
    return `<span class="trend trend--up"><svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M6 2l5 7H1z"/></svg>+${diff}</span>`;
  }
  if (diff < 0) {
    return `<span class="trend trend--down"><svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M6 10L1 3h10z"/></svg>−${Math.abs(diff)}</span>`;
  }
  return '<span class="trend trend--flat">±0</span>';
}

function renderRatingSkeleton(root) {
  root.innerHTML = MODES.map(
    () => `
      <article class="rating glass" aria-hidden="true">
        <span class="skeleton" style="width:40%"></span>
        <span class="skeleton skeleton--lg"></span>
        <span class="skeleton skeleton--block"></span>
      </article>`
  ).join('');
}

function renderRatings(root, stats, history) {
  root.innerHTML = MODES.map((mode) => {
    const isPuzzle = mode.key === 'tactics';
    const entry = stats ? stats[mode.key] : null;
    const current = isPuzzle ? entry?.highest?.rating : entry?.last?.rating;
    let series = history[mode.cls] || [];
    let diff = null;
    let tone = 'flat';
    let foot;

    if (isPuzzle) {
      if (entry?.highest && entry?.lowest) {
        series = [entry.lowest, entry.highest].sort((a, b) => a.date - b.date).map((point) => point.rating);
      }
      tone = 'accent';
      foot = 'Peak puzzle rating';
    } else {
      if (series.length > 1) {
        diff = series[series.length - 1] - series[0];
        tone = diff > 0 ? 'up' : diff < 0 ? 'down' : 'flat';
      }
      foot = series.length > 1 ? `Change over the last ${series.length} games` : 'No recent games';
    }

    const value = typeof current === 'number' ? current : null;
    if (!series.length && value !== null) {
      series = [value];
    }

    return `
      <article class="rating glass">
        <header class="rating__head">
          <span class="rating__icon">${MODE_ICONS[mode.cls]}</span>
          <h3>${mode.label}</h3>
        </header>
        <div class="rating__row">
          <p class="rating__value${value === null ? ' rating__value--none' : ''}">${value === null ? 'Unrated' : value}</p>
          ${trendMarkup(diff)}
        </div>
        ${series.length ? sparkline(series, `spark-${mode.cls}`, tone) : '<span class="skeleton skeleton--block" style="animation:none"></span>'}
        <p class="rating__foot">${foot}</p>
      </article>`;
  }).join('');
}

function countMoves(game) {
  if (typeof game.moves === 'number') {
    return game.moves;
  }
  if (!game.pgn) {
    return null;
  }
  const tokens = game.pgn
    .replace(/^\[.*\]$/gm, '')
    .replace(/\{[^}]*\}/g, '')
    .split(/\s+/)
    .filter((token) => token && !/^\d+\.+$/.test(token) && !/^(1-0|0-1|1\/2-1\/2|\*)$/.test(token));
  return tokens.length ? Math.ceil(tokens.length / 2) : null;
}

function formatTimeControl(control, timeClass) {
  if (!control) {
    return timeClass || '';
  }
  if (control.includes('/')) {
    const days = Math.round(Number(control.split('/')[1]) / 86400);
    return `${days} day${days === 1 ? '' : 's'}`;
  }
  const [base, increment] = control.split('+').map(Number);
  const baseLabel = base % 60 === 0 ? base / 60 : `${base}s`;
  if (increment) {
    return `${baseLabel} | ${increment}`;
  }
  return base % 60 === 0 ? `${base / 60} min` : `${base}s`;
}

function formatDate(seconds) {
  return new Date(seconds * 1000).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

function outcomeOf(result) {
  if (result === 'win') {
    return { label: 'Win', cls: 'win' };
  }
  if (DRAW_RESULTS.has(result)) {
    return { label: 'Draw', cls: 'draw' };
  }
  return { label: 'Loss', cls: 'loss' };
}

function renderGamesSkeleton(body) {
  body.innerHTML = Array.from({ length: 5 }, () => '<tr class="games__skeleton"><td colspan="6"><span class="skeleton" style="height:22px"></span></td></tr>').join('');
}

function renderGames(body, games, user) {
  if (!games.length) {
    body.innerHTML = '<tr class="games__empty"><td colspan="6">No games played in the last few months.</td></tr>';
    return;
  }

  body.innerHTML = games
    .slice(0, CONFIG.chess.gameLimit)
    .map((game) => {
      const mine = game.white.username.toLowerCase() === user.toLowerCase() ? 'white' : 'black';
      const outcome = outcomeOf(game[mine].result);
      const score = game.white.result === 'win' ? '1-0' : game.black.result === 'win' ? '0-1' : '½-½';
      const accuracy = game.accuracies && typeof game.accuracies[mine] === 'number' ? `${game.accuracies[mine].toFixed(1)}%` : '—';
      const moves = countMoves(game);
      const icon = MODE_ICONS[game.time_class] || MODE_ICONS.rapid;
      const player = (side) => `
        <span class="player${mine === side ? ' is-me' : ''}">
          <i class="piece piece--${side}"></i>
          <span>${escapeHtml(game[side].username)} <span class="player__rating">(${game[side].rating})</span></span>
        </span>`;

      return `
        <tr>
          <td class="col-mode" data-label="Mode">
            <span class="mode"><span class="mode__icon">${icon}</span>${escapeHtml(formatTimeControl(game.time_control, game.time_class))}</span>
          </td>
          <td class="col-players" data-label="Players"><div class="players">${player('white')}${player('black')}</div></td>
          <td class="col-result" data-label="Result"><span class="result"><span class="score">${score}</span><span class="badge badge--${outcome.cls}">${outcome.label}</span></span></td>
          <td class="col-meta" data-label="Accuracy">${accuracy}</td>
          <td class="col-meta" data-label="Moves">${moves === null ? '—' : moves}</td>
          <td class="col-meta" data-label="Date"><a href="${escapeHtml(game.url)}" target="_blank" rel="noopener noreferrer">${formatDate(game.end_time)}</a></td>
        </tr>`;
    })
    .join('');
}

function buildHistory(games, user) {
  const history = {};
  games
    .slice()
    .sort((a, b) => a.end_time - b.end_time)
    .forEach((game) => {
      const side = game.white.username.toLowerCase() === user.toLowerCase() ? 'white' : 'black';
      (history[game.time_class] = history[game.time_class] || []).push(game[side].rating);
    });
  Object.keys(history).forEach((key) => {
    history[key] = history[key].slice(-CONFIG.chess.sparkPoints);
  });
  return history;
}

async function loadGames(base) {
  const archives = await getJSON(`${base}/games/archives`);
  const urls = (archives.archives || []).slice(-CONFIG.chess.archiveMonths).reverse();
  if (!urls.length) {
    return [];
  }
  const results = await Promise.allSettled(urls.map((url) => getJSON(url)));
  const fulfilled = results.filter((result) => result.status === 'fulfilled');
  if (!fulfilled.length) {
    throw new Error('No archive could be loaded');
  }
  return fulfilled
    .flatMap((result) => result.value.games || [])
    .filter((game) => game.rules === 'chess' && game.end_time)
    .sort((a, b) => b.end_time - a.end_time);
}

function initGamesToggle() {
  const button = $('[data-games-toggle]');
  const panel = $('[data-games-panel]');
  if (!button || !panel) {
    return;
  }

  const mobile = window.matchMedia('(max-width: 760px)');
  let override = null;

  const update = () => {
    const hidden = override === null ? mobile.matches : override;
    panel.hidden = hidden;
    button.setAttribute('aria-expanded', String(!hidden));
    button.textContent = hidden ? 'Show games table' : 'Hide games table';
  };

  button.addEventListener('click', () => {
    override = !panel.hidden;
    update();
  });
  mobile.addEventListener('change', update);
  update();
}

async function initChess() {
  const ratings = $('[data-ratings]');
  const body = $('[data-games]');
  if (!ratings || !body) {
    return;
  }

  const note = $('[data-chess-note]');
  const user = CONFIG.chess.user;
  const base = `https://api.chess.com/pub/player/${encodeURIComponent(user.toLowerCase())}`;

  renderRatingSkeleton(ratings);
  renderGamesSkeleton(body);

  const [liveStats, liveGames] = await Promise.all([
    getJSON(`${base}/stats`).catch(() => null),
    loadGames(base).catch(() => null)
  ]);

  const stats = liveStats || CHESS_FALLBACK.stats;
  const games = liveGames || CHESS_FALLBACK.games;

  if (!liveStats || !liveGames) {
    note.textContent = 'Live data from Chess.com could not be loaded, so saved sample values are shown instead.';
    note.hidden = false;
  }

  renderRatings(ratings, stats, buildHistory(games, user));
  renderGames(body, games, user);
}

initNav();
initReveal();
initAvatars();
initFooter();
initStatus();
initAge();
renderSocials();
renderLinkList(SITEMAPS, '[data-sitemaps]', '[data-sitemaps-empty]');
renderLinkList(PROJECTS, '[data-projects]', '[data-projects-empty]');
renderSkills();
initContributions();
initGamesToggle();
initChess();