const CORS_PROXY = '';

const ANIME_TEMPLATE = {
  id: 'unique-id',
  title: 'Title',
  author: '',
  releaseDate: '',
  rating: 0,
  status: 'completed',
  cover: '',
  watchUrl: '',
  review: 'Liked: ...\nDisliked: ...'
};

const ANIME_LIST = [
  // { id: 'DB', title: "Dragon Ball", author: 'Akira Toriyama', releaseDate: '1985-04-26', rating: 9, status: 'completed', cover: '', watchUrl: 'https://www.crunchyroll.com/search?q=Dragon+Ball', review: 'Liked: great action sequences and character development.\nDisliked: some repetitive storylines.' },
  // { id: 'DBZ', title: "Dragon Ball Z", author: 'Akira Toriyama', releaseDate: '1989-04-26', rating: 9, status: 'completed', cover: '', watchUrl: 'https://www.crunchyroll.com/search?q=Dragon+Ball+Z', review: 'Liked: intense battles and character development.\nDisliked: some filler episodes.' }
];

const STATUS = { completed: 'Completed', watching: 'Watching', plan: 'Plan to watch' };
const $ = (selector) => document.querySelector(selector);
const modal = $('#modal');
let filter = 'all';
let openId = null;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function hasRating(anime) {
  return typeof anime.rating === 'number';
}

function safeUrl(value) {
  try {
    const url = new URL(value, location.href);
    return ['http:', 'https:', 'file:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

function poster(anime) {
  const box = el('span', 'poster');
  box.append(el('span', '', anime.title));
  if (anime.cover) {
    const img = el('img');
    img.alt = anime.title + ' poster';
    img.loading = 'lazy';
    img.onerror = () => img.remove();
    img.src = anime.cover;
    box.append(img);
  }
  return box;
}

function card(anime, rank) {
  const button = el('button', 'card');
  button.type = 'button';
  button.dataset.id = anime.id;
  const media = el('span', 'card__media');
  media.append(poster(anime));
  if (anime.status === 'watching') media.append(el('span', 'badge', anime.progress || 'Watching'));
  if (rank) media.append(el('span', 'rank', rank));
  const meta = hasRating(anime) ? `★ ${anime.rating}/10` : STATUS[anime.status];
  button.append(media, el('span', 'card__title', anime.title), el('span', 'card__meta', meta));
  button.addEventListener('click', () => openModal(anime));
  return button;
}

function fill(target, list, ranked) {
  const cards = list.map((anime, index) => card(anime, ranked ? index + 1 : 0));
  $(target).replaceChildren(...(cards.length ? cards : [el('p', 'note', 'Nothing here yet.')]));
}

function render() {
  const query = $('#search').value.trim().toLowerCase();
  const searching = query !== '' || filter !== 'all';
  $('#clear').hidden = !searching;
  $('#results-section').hidden = !searching;
  $('#home').hidden = searching;
  if (!searching) return;
  const matches = ANIME_LIST.filter((anime) =>
    (filter === 'all' || anime.status === filter) &&
    [anime.title, anime.author, anime.review].join(' ').toLowerCase().includes(query)
  );
  $('#count').textContent = matches.length ? `${matches.length} found` : 'No matches. Try another word or press Clear.';
  $('#results').replaceChildren(...matches.map((anime) => card(anime)));
}

function renderHome() {
  const top = ANIME_LIST
    .filter((anime) => anime.status !== 'plan' && hasRating(anime))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 10);
  fill('#top', top, true);
  fill('#watching', ANIME_LIST.filter((anime) => anime.status === 'watching'));
  fill('#plan', ANIME_LIST.filter((anime) => anime.status === 'plan'));
}

function setFilter(value) {
  filter = value;
  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === value));
  });
  render();
}

function formatDate(value) {
  const date = new Date(value);
  return value && !Number.isNaN(date.getTime())
    ? date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    : 'Unknown';
}

function fillModal(anime) {
  $('#modal-poster').replaceChildren(poster(anime));
  $('#modal-title').textContent = anime.title;
  $('#modal-author').textContent = anime.author || 'Unknown';
  $('#modal-date').textContent = formatDate(anime.releaseDate);
  $('#modal-status').textContent = [STATUS[anime.status], anime.progress].filter(Boolean).join(', ');
  const stars = hasRating(anime) ? Math.round(Math.min(10, Math.max(0, anime.rating))) / 2 : 0;
  $('#modal-stars').style.setProperty('--fill', `${stars * 20}%`);
  $('#modal-stars').setAttribute('aria-label', `${stars} out of 5 stars`);
  $('#modal-rating').textContent = hasRating(anime) ? `${anime.rating}/10` : 'Not rated';
  $('#modal-review').textContent = anime.review;
  const url = safeUrl(anime.watchUrl || '');
  $('#modal-watch').hidden = !anime.watchUrl || !url;
  $('#modal-watch').href = url;
}

function openModal(anime) {
  openId = anime.id;
  fillModal(anime);
  modal.showModal();
  $('.modal__body').scrollTop = 0;
}

async function getJson(url, options) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(response.status);
  return response.json();
}

async function fromAniList(anime) {
  const query = `query ($id: Int, $search: String) {
    Media(id: $id, search: $search, type: ANIME) {
      coverImage { extraLarge }
      startDate { year month day }
      studios(isMain: true) { nodes { name } }
      staff(sort: RELEVANCE, perPage: 8) { edges { role node { name { full } } } }
    }
  }`;
  const variables = anime.anilistId ? { id: anime.anilistId } : { search: anime.title };
  const { data } = await getJson('https://graphql.anilist.co', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables })
  });
  const media = data.Media;
  const creator = media.staff.edges.find((edge) => /original (creator|story)/i.test(edge.role))
    || media.staff.edges.find((edge) => edge.role === 'Director');
  const { year, month, day } = media.startDate;
  return {
    cover: media.coverImage.extraLarge,
    author: creator?.node.name.full || media.studios.nodes[0]?.name,
    releaseDate: year && month && day ? `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}` : ''
  };
}

async function fromJikan(anime) {
  const path = anime.malId ? `/${anime.malId}` : `?limit=1&q=${encodeURIComponent(anime.title)}`;
  const { data } = await getJson('https://api.jikan.moe/v4/anime' + path);
  const item = Array.isArray(data) ? data[0] : data;
  return {
    cover: item.images.webp.large_image_url,
    author: item.studios[0]?.name,
    releaseDate: item.aired.from?.slice(0, 10)
  };
}

async function fromOpenGraph(anime) {
  if (!CORS_PROXY || !anime.watchUrl) return {};
  const response = await fetch(CORS_PROXY + encodeURIComponent(anime.watchUrl), { signal: AbortSignal.timeout(8000) });
  if (!response.ok) return {};
  const page = new DOMParser().parseFromString(await response.text(), 'text/html');
  return { cover: page.querySelector('meta[property="og:image"]')?.content };
}

function merge(anime, found) {
  ['cover', 'author', 'releaseDate'].forEach((key) => {
    if (!anime[key] && found[key]) anime[key] = found[key];
  });
}

function refresh(anime) {
  document.querySelectorAll(`.card[data-id="${CSS.escape(anime.id)}"] .poster`).forEach((node) => {
    node.replaceWith(poster(anime));
  });
  if (modal.open && openId === anime.id) fillModal(anime);
}

async function autoFill() {
  for (const anime of ANIME_LIST) {
    if (anime.cover && anime.author && anime.releaseDate) continue;
    const key = `meta:${anime.id}:${anime.anilistId || anime.malId || anime.title}`;
    let found = null;
    try {
      found = JSON.parse(localStorage.getItem(key));
    } catch {}
    if (!found) {
      for (const source of [fromAniList, fromJikan, fromOpenGraph]) {
        try {
          const result = await source(anime);
          if (result.cover) {
            found = result;
            break;
          }
        } catch (error) {
          console.warn(anime.title, error.message);
        }
      }
      if (found) {
        try {
          localStorage.setItem(key, JSON.stringify(found));
        } catch {}
      }
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
    if (found) {
      merge(anime, found);
      refresh(anime);
    }
  }
}

$('#search').addEventListener('input', render);
$('#filters').addEventListener('click', (event) => {
  if (event.target.dataset.filter) setFilter(event.target.dataset.filter);
});
$('#clear').addEventListener('click', () => {
  $('#search').value = '';
  setFilter('all');
  $('#search').focus();
});
$('#close').addEventListener('click', () => modal.close());
modal.addEventListener('click', (event) => {
  if (event.target === modal) modal.close();
});
$('#year').textContent = new Date().getFullYear();

renderHome();
autoFill();