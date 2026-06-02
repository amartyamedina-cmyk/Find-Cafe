/* ============================================================
   FIND CAFE — script.js
   Desain Antarmuka Pengguna · Universitas Brawijaya 2026
============================================================ */

/* ---------- DATA ---------- */
const cafes = [
  {
    id: 1,
    name: 'Kopitiam Bromo',
    addr: 'Jl. Soekarno Hatta No. 9',
    dist: '350m',
    rating: 4.8,
    reviews: 124,
    seats: 18,
    status: 'available',
    fac: ['📶', '🔌', '❄️', '🌿', '🅿️'],
    facLabel: ['Wi-Fi', 'Stop Kontak', 'AC', 'Outdoor', 'Parkir'],
    emoji: '☕',
    bg: 'linear-gradient(135deg,#7A300A,#C85A1A)',
    mapTop: '22%', mapLeft: '38%',
  },
  {
    id: 2,
    name: 'Malang Brew Co.',
    addr: 'Jl. Ijen Boulevard No. 22',
    dist: '600m',
    rating: 4.7,
    reviews: 98,
    seats: 8,
    status: 'crowded',
    fac: ['📶', '🔌', '🌿'],
    facLabel: ['Wi-Fi', 'Stop Kontak', 'Outdoor'],
    emoji: '🏠',
    bg: 'linear-gradient(135deg,#5C3D22,#9B7355)',
    mapTop: '45%', mapLeft: '58%',
  },
  {
    id: 3,
    name: 'Espresso Room',
    addr: 'Jl. Surabaya No. 14',
    dist: '900m',
    rating: 4.6,
    reviews: 76,
    seats: 0,
    status: 'full',
    fac: ['📶', '❄️', '🅿️'],
    facLabel: ['Wi-Fi', 'AC', 'Parkir'],
    emoji: '🌿',
    bg: 'linear-gradient(135deg,#7A300A,#C85A1A)',
    mapTop: '18%', mapLeft: '68%',
  },
  {
    id: 4,
    name: 'Teras Kopi',
    addr: 'Jl. Veteran No. 55',
    dist: '1.1km',
    rating: 4.5,
    reviews: 54,
    seats: 22,
    status: 'available',
    fac: ['📶', '🔌', '🌿', '🅿️'],
    facLabel: ['Wi-Fi', 'Stop Kontak', 'Outdoor', 'Parkir'],
    emoji: '🍃',
    bg: 'linear-gradient(135deg,#E0D0BC,#C4A882)',
    mapTop: '62%', mapLeft: '24%',
  },
  {
    id: 5,
    name: 'Caffé Volta',
    addr: 'Jl. Ijen No. 7',
    dist: '800m',
    rating: 4.7,
    reviews: 42,
    seats: 14,
    status: 'available',
    fac: ['📶', '🔌', '❄️'],
    facLabel: ['Wi-Fi', 'Stop Kontak', 'AC'],
    emoji: '⚡',
    bg: 'linear-gradient(135deg,#3A2A60,#7B5EA7)',
    mapTop: '52%', mapLeft: '76%',
  },
  {
    id: 6,
    name: 'Kopi Nusantara',
    addr: 'Jl. Kawi No. 18',
    dist: '1.4km',
    rating: 4.4,
    reviews: 61,
    seats: 5,
    status: 'crowded',
    fac: ['📶', '🌿'],
    facLabel: ['Wi-Fi', 'Outdoor'],
    emoji: '🌺',
    bg: 'linear-gradient(135deg,#2D5A27,#5A9E52)',
    mapTop: '72%', mapLeft: '50%',
  },
];

const statusMap = {
  available: { label: 'Tersedia',    cls: 'available' },
  crowded:   { label: 'Hampir Penuh', cls: 'crowded'  },
  full:      { label: 'Penuh',       cls: 'full'      },
};

/* ---------- ACTIVE CAFE ---------- */
let activeCafe = cafes[0];

/* ---------- PAGE NAVIGATION ---------- */
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const pg = document.getElementById('page-' + id);
  if (pg) { pg.classList.add('active'); window.scrollTo(0, 0); }

  // Update nav links
  ['home','explore','map','notif','profile'].forEach(n => {
    const el = document.getElementById('nl-' + n);
    if (el) el.classList.toggle('active', n === id);
  });
}

/* ---------- SHOW DETAIL (from card or profile) ---------- */
function showDetail(cafeId) {
  const c = cafes.find(x => x.id === cafeId) || cafes[0];
  activeCafe = c;

  // Hero
  document.getElementById('detailHero').style.background = c.bg;
  document.getElementById('detailEmoji').textContent = c.emoji;
  document.getElementById('detailName').textContent   = c.name;
  document.getElementById('detailAddr').textContent   = c.addr;

  // Stats
  document.getElementById('dRating').textContent  = c.rating;
  document.getElementById('dSeats').textContent   = c.seats || '—';
  document.getElementById('dDist').textContent    = c.dist;
  document.getElementById('dReviews').textContent = c.reviews;

  // Booking widget
  document.getElementById('bwCafe').textContent  = c.name;
  document.getElementById('osCafe').textContent  = c.name;

  showPage('detail');
}

/* ---------- RENDER CAFE CARD ---------- */
function cafeCard(c, size) {
  const s = statusMap[c.status];
  const facHtml = c.fac.slice(0,3).map((f,i) =>
    `<span class="fac-tag">${f} ${c.facLabel[i]}</span>`
  ).join('');

  const bookBtn = c.status === 'full'
    ? `<button class="card-btn card-btn-primary" disabled style="opacity:.45;cursor:not-allowed">Penuh</button>`
    : `<button class="card-btn card-btn-primary" onclick="showDetail(${c.id})">Reservasi</button>`;

  return `
    <div class="cafe-card" onclick="showDetail(${c.id})">
      <div class="card-thumb" style="background:${c.bg}">
        <span style="font-size:38px">${c.emoji}</span>
        <div class="card-status">
          <span class="status-pill ${s.cls}">${s.label}</span>
        </div>
      </div>
      <div class="card-body">
        <div class="card-name">${c.name}</div>
        <div class="card-addr">📍 ${c.addr} · ${c.dist}</div>
        <div class="card-meta-row">
          <span class="card-rating">★ ${c.rating} <span class="card-rating-count">(${c.reviews})</span></span>
          ${c.seats > 0 ? `<small style="color:var(--available);font-weight:600">${c.seats} kursi</small>` : ''}
        </div>
        <div class="card-fac">${facHtml}</div>
        <div class="card-actions">
          ${bookBtn}
          <button class="card-btn card-btn-secondary" onclick="event.stopPropagation();showDetail(${c.id})">Detail</button>
        </div>
      </div>
    </div>`;
}

/* ---------- RENDER GRIDS ---------- */
function renderGrids() {
  const homeEl    = document.getElementById('homeGrid');
  const popularEl = document.getElementById('popularGrid');
  const exploreEl = document.getElementById('exploreGrid');

  if (homeEl)    homeEl.innerHTML    = cafes.slice(0,4).map(c => cafeCard(c)).join('');
  if (popularEl) popularEl.innerHTML = [...cafes].sort((a,b)=>b.rating-a.rating).slice(0,3).map(c => cafeCard(c)).join('');
  if (exploreEl) exploreEl.innerHTML = cafes.map(c => cafeCard(c)).join('');
}

/* ---------- MAP ---------- */
function renderMap() {
  const pinsEl     = document.getElementById('mapPins');
  const listEl     = document.getElementById('mapListItems');
  if (!pinsEl || !listEl) return;

  // Pins on map canvas
  pinsEl.innerHTML = cafes.map(c => {
    const color = c.status === 'available' ? 'var(--available)'
                : c.status === 'crowded'   ? 'var(--crowded)'
                : 'var(--full)';
    return `<div class="map-pin" title="${c.name}"
      style="top:${c.mapTop};left:${c.mapLeft};background:${color}"
      onclick="selectMapPin(${c.id})"></div>`;
  }).join('');

  // List panel
  listEl.innerHTML = cafes.map(c => {
    const s = statusMap[c.status];
    return `
      <div class="map-list-item" id="mli-${c.id}" onclick="selectMapPin(${c.id})">
        <div class="mli-thumb" style="background:${c.bg}">${c.emoji}</div>
        <div class="mli-body">
          <div class="mli-name">${c.name}</div>
          <div class="mli-addr">${c.dist} · ${c.addr}</div>
          <div class="mli-foot">
            <span class="status-pill ${s.cls}">${s.label}</span>
            <span class="card-rating" style="font-size:12px">★ ${c.rating}</span>
          </div>
        </div>
      </div>`;
  }).join('');
}

function selectMapPin(id) {
  const c = cafes.find(x => x.id === id);
  if (!c) return;

  // Highlight list item
  document.querySelectorAll('.map-list-item').forEach(el => el.classList.remove('active'));
  const li = document.getElementById('mli-' + id);
  if (li) { li.classList.add('active'); li.scrollIntoView({ behavior:'smooth', block:'nearest' }); }

  // Highlight pin
  document.querySelectorAll('.map-pin').forEach(p => p.classList.remove('active'));
  const pins = document.querySelectorAll('.map-pin');
  const idx = cafes.findIndex(x => x.id === id);
  if (pins[idx]) pins[idx].classList.add('active');

  // Popup
  const s = statusMap[c.status];
  const popup = document.getElementById('mapPopup');
  document.getElementById('popupName').textContent   = c.name;
  document.getElementById('popupAddr').textContent   = c.addr + ' · ' + c.dist;
  document.getElementById('popupRating').textContent = '★ ' + c.rating;

  const statusEl = document.getElementById('popupStatus');
  statusEl.textContent  = s.label;
  statusEl.className    = 'status-pill ' + s.cls;

  document.getElementById('popupBtn').onclick = () => showDetail(id);
  popup.classList.add('show');
}

/* ---------- CHIP FILTER ---------- */
function filterChip(el, groupId) {
  const group = document.getElementById(groupId);
  if (!group) return;
  group.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}

/* ---------- BOOKING WIDGET ---------- */
let bwSeats = 2;
let bwAreaName = 'Indoor';
let bwTimeVal  = '11:00';

function bwTime(el) {
  if (el.classList.contains('na')) return;
  document.querySelectorAll('.bw-time').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  bwTimeVal = el.textContent;
  updateSummary();
}

function bwArea(el) {
  document.querySelectorAll('.area-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  bwAreaName = el.querySelector('.an').textContent;
  updateSummary();
}

function bwSeat(delta) {
  bwSeats = Math.max(1, Math.min(8, bwSeats + delta));
  const el = document.getElementById('bwSeatVal');
  if (el) el.textContent = bwSeats;
  updateSummary();
}

function updateSummary() {
  const seatsEl = document.getElementById('osSeats');
  const timeEl  = document.getElementById('osTime');
  if (seatsEl) seatsEl.textContent = bwSeats + ' kursi · ' + bwAreaName;
  if (timeEl)  timeEl.textContent  = bwTimeVal;
}

/* ---------- CONFIRM BOOKING ---------- */
function confirmBooking() {
  const code = 'FC-' + Math.floor(1000 + Math.random() * 9000);
  const cafe = activeCafe ? activeCafe.name : 'Kafe';

  const refCode   = document.getElementById('refCode');
  const refDetail = document.getElementById('refDetail');
  const qrCode    = document.getElementById('qrCode');

  if (refCode)   refCode.textContent   = code;
  if (qrCode)    qrCode.textContent    = code;
  if (refDetail) refDetail.textContent =
    `${cafe} · ${bwTimeVal} · ${bwSeats} kursi · ${bwAreaName}`;

  document.getElementById('successOverlay').classList.add('show');
}

/* ---------- INIT ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderGrids();
  renderMap();
  updateSummary();
});