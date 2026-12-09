/* =====================================================
   Agri Cloud — Main JavaScript
   ===================================================== */

// ── NAVBAR SCROLL & MOBILE MENU ────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 60);
});

function toggleMenu() {
  document.getElementById('navMobile')?.classList.toggle('open');
}

function closeMenu() {
  document.getElementById('navMobile')?.classList.remove('open');
}

document.querySelectorAll('#navMobile a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

// ── LIVE SENSOR SIMULATION (Hero card) ─────────────────
const sensorRanges = {
  temp:  { base: 28.4, range: 1.2, id: 'h-temp', fmt: v => v.toFixed(1) + '°C' },
  humid: { base: 72, range: 4, id: 'h-humid', fmt: v => Math.round(v) + '%' },
  soil:  { base: 64, range: 5, id: 'h-soil', fmt: v => Math.round(v) + '%' },
  light: { base: 8.2, range: 0.8, id: 'h-light', fmt: v => v.toFixed(1) + 'k lux' },
};

function updateHeroSensors() {
  Object.values(sensorRanges).forEach(s => {
    const el = document.getElementById(s.id);
    if (!el) return;
    const val = s.base + (Math.random() - 0.5) * s.range;
    el.textContent = s.fmt(val);
    el.style.transition = 'color 0.4s';
    el.style.color = '#2d7a3a';
    setTimeout(() => el.style.color = '', 600);
  });
}
setInterval(updateHeroSensors, 4000);

// ── CROP MONITOR ────────────────────────────────────────
const cropData = {
  rice: {
    stage:'Tillering', harvest:'42 days', yield:'4.2 t/ha', health:'87/100',
    water:'HIGH', disease:'LOW',
    moisture: [52, 58, 61, 55, 67, 63, 64],
  },
  veg: {
    stage:'Vegetative', harvest:'28 days', yield:'18 t/ha', health:'91/100',
    water:'MEDIUM', disease:'LOW',
    moisture: [48, 50, 53, 49, 55, 58, 57],
  },
  coconut: {
    stage:'Fruiting', harvest:'120 days', yield:'85 nuts/tree', health:'78/100',
    water:'LOW', disease:'MEDIUM',
    moisture: [38, 40, 37, 42, 44, 41, 43],
  },
  rubber: {
    stage:'Tapping', harvest:'Ongoing', yield:'1.8 kg/tree', health:'82/100',
    water:'LOW', disease:'LOW',
    moisture: [44, 46, 48, 45, 50, 52, 51],
  },
};

function showCrop(key) {
  const data = cropData[key];
  if (!data) return;

  // Update tabs
  document.querySelectorAll('.cm-tab').forEach((t, i) => {
    t.classList.toggle('active', ['rice','veg','coconut','rubber'][i] === key);
  });

  // Update stats
  setText('cs-stage', data.stage);
  setText('cs-harvest', data.harvest);
  setText('cs-yield', data.yield);
  setText('cs-health', data.health);
  setText('cs-water', data.water);
  setText('cs-disease', data.disease);

  setClass('cs-water', data.water === 'HIGH' ? 'cfs-val amber' : 'cfs-val green');
  setClass('cs-disease', data.disease === 'MEDIUM' ? 'cfs-val amber' : 'cfs-val green');

  // Render chart
  renderMoistureChart(data.moisture);
}

function renderMoistureChart(values) {
  const barsEl = document.getElementById('chart-bars');
  const axisEl = document.getElementById('chart-xaxis');
  if (!barsEl || !axisEl) return;

  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const max = Math.max(...values);
  barsEl.innerHTML = '';
  axisEl.innerHTML = '';

  values.forEach((v, i) => {
    const bar = document.createElement('div');
    bar.className = 'chart-bar-item';
    bar.style.height = ((v / max) * 90) + 'px';
    bar.title = `${days[i]}: ${v}%`;
    barsEl.appendChild(bar);

    const label = document.createElement('span');
    label.textContent = days[i];
    axisEl.appendChild(label);
  });
}

// Initialize crop monitor
if (document.getElementById('cm-chart')) {
  showCrop('rice');
  // Animate sensors in crop section
  setInterval(() => {
    updateSensorEl('s-temp', 28.4, 1.2, v => v.toFixed(1) + '°C');
    updateSensorEl('s-hum', 72, 4, v => Math.round(v) + '%');
    updateSensorEl('s-soil', 64, 5, v => Math.round(v) + '%');
    updateSensorEl('s-ph', 6.8, 0.2, v => v.toFixed(1));
    updateSensorEl('s-wind', 12, 3, v => Math.round(v) + ' km/h');
    updateSensorEl('s-rain', 2.4, 0.5, v => v.toFixed(1) + 'mm');
  }, 3000);
}

// ── WEATHER FORECAST ────────────────────────────────────
function getWeekday(offset) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offset);
  return date.toLocaleDateString('en-US', { weekday: 'long' });
}

const weatherForecast = [
  { day: 'Today', icon: '⛅', high: 31, low: 24, desc: 'Partly Cloudy', rain: '15%', today: true },
  { day: getWeekday(1), icon: '☀️', high: 33, low: 25, desc: 'Mostly Sunny', rain: '5%' },
  { day: getWeekday(2), icon: '🌧️', high: 27, low: 22, desc: 'Heavy Rain', rain: '90%' },
  { day: getWeekday(3), icon: '⛈️', high: 25, low: 21, desc: 'Thunderstorm', rain: '85%' },
  { day: getWeekday(4), icon: '🌤️', high: 29, low: 23, desc: 'Clearing', rain: '30%' },
];

let weatherUnit = 'C';

function formatTempVal(c) {
  return weatherUnit === 'F' ? `${Math.round((c * 9) / 5 + 32)}°F` : `${c}°C`;
}

function setWeatherUnit(unit) {
  weatherUnit = unit === 'F' ? 'F' : 'C';
  document.getElementById('unit-c')?.classList.toggle('active', weatherUnit === 'C');
  document.getElementById('unit-f')?.classList.toggle('active', weatherUnit === 'F');
  renderWeather();
}

function renderWeather() {
  const strip = document.getElementById('weather-strip');
  if (!strip) return;
  strip.innerHTML = weatherForecast.map(w => `
    <div class="weather-card${w.today ? ' today' : ''}">
      <div class="wc-day">${w.day}</div>
      <div class="wc-icon">${w.icon}</div>
      <div class="wc-temp">${formatTempVal(w.high)} / ${formatTempVal(w.low)}</div>
      <div class="wc-desc">${w.desc}</div>
      <div class="wc-rain">🌧️ ${w.rain}</div>
    </div>
  `).join('');

  const alertTitle = document.getElementById('weather-alert-title');
  const alertSub = document.getElementById('weather-alert-sub');
  if (alertTitle) alertTitle.textContent = `Heavy Rain Alert — ${getWeekday(2)} (${getWeekday(2).slice(0, 3).toUpperCase()})`;
  if (alertSub) alertSub.textContent = `Expected 45–60mm rainfall on ${getWeekday(2)}. Avoid pesticide application. Ensure drainage channels are clear. Harvest ready crops within 36 hours.`;
}
renderWeather();

// ── MARKET PRICES ────────────────────────────────────────
const marketData = [
  { name: 'Rice (Paddy)', variety: 'Jyothi', price: 2240, unit: 'qtl', change: +45, market: 'Tiruvalla', trend: [5,6,5,7,8,7,8] },
  { name: 'Coconut', variety: 'West Coast Tall', price: 32, unit: 'unit', change: +2, market: 'Haripad', trend: [4,5,6,5,7,6,7] },
  { name: 'Rubber', variety: 'RSS-4', price: 198, unit: 'kg', change: -3, market: 'Kottayam', trend: [8,7,6,7,6,5,5] },
  { name: 'Tapioca', variety: 'H-226', price: 18, unit: 'kg', change: +1, market: 'Thiruvalla', trend: [3,4,4,5,4,5,5] },
  { name: 'Banana', variety: 'Nendran', price: 54, unit: 'kg', change: +6, market: 'Ernakulam', trend: [4,5,5,6,7,7,8] },
  { name: 'Vegetables', variety: 'Mixed Farm Lot', price: 42, unit: 'kg', change: -8, market: 'Kochi', trend: [7,6,7,5,5,4,4] },
];

let marketFilter = 'all';
let marketQuery = '';

function setMarketFilter(mode, btn) {
  marketFilter = mode;
  document.querySelectorAll('.market-filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderMarket();
}

function setMarketSearch(val) {
  marketQuery = String(val || '').trim().toLowerCase();
  renderMarket();
}

function renderMarket() {
  const tbody = document.getElementById('market-tbody');
  if (!tbody) return;
  const rows = marketData.filter(row => {
    if (marketFilter === 'up' && row.change < 0) return false;
    if (marketFilter === 'down' && row.change >= 0) return false;
    if (marketQuery) {
      const hay = `${row.name} ${row.variety} ${row.market}`.toLowerCase();
      if (!hay.includes(marketQuery)) return false;
    }
    return true;
  });

  if (rows.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:1.4rem">No commodities match your filter.</td></tr>';
    return;
  }

  tbody.innerHTML = rows.map(row => {
    const up = row.change >= 0;
    const sparkBars = row.trend.map((v, i) => {
      const h = (v / 8) * 20;
      const isLast = i === row.trend.length - 1;
      return `<div class="spark-bar" style="height:${h}px;${isLast ? 'background:var(--green-light)' : ''}"></div>`;
    }).join('');
    return `<tr>
      <td><strong>${row.name}</strong></td>
      <td style="color:var(--text-muted)">${row.variety}</td>
      <td><strong>₹${row.price.toLocaleString('en-IN')}/${row.unit}</strong></td>
      <td class="${up ? 'price-up' : 'price-down'}">${up ? '▲' : '▼'} ₹${Math.abs(row.change)}</td>
      <td style="color:var(--text-muted)">${row.market}</td>
      <td><div class="sparkline">${sparkBars}</div></td>
    </tr>`;
  }).join('');
}
renderMarket();

// ── ROI & SAVINGS ESTIMATOR ──────────────────────────────
const roiCropProfiles = {
  rice: { waterKLPerHa: 420, profitPerHa: 18500 },
  coconut: { waterKLPerHa: 310, profitPerHa: 22000 },
  banana: { waterKLPerHa: 390, profitPerHa: 26500 },
  turmeric: { waterKLPerHa: 280, profitPerHa: 29000 },
  veg: { waterKLPerHa: 350, profitPerHa: 24000 },
};

function updateRoiEstimator() {
  const haEl = document.getElementById('roi-hectares');
  const cropEl = document.getElementById('roi-crop');
  if (!haEl || !cropEl) return;
  const ha = Math.max(1, parseInt(haEl.value, 10) || 4);
  const profile = roiCropProfiles[cropEl.value] || roiCropProfiles.rice;
  const waterSavedKL = Math.round(ha * profile.waterKLPerHa);
  const estGain = Math.round(ha * profile.profitPerHa);
  const recPlan = ha <= 5 ? 'Pro (₹499/mo)' : (ha <= 15 ? 'Growth (₹1,199/mo)' : 'Enterprise');

  setText('roi-hec-val', `${ha} ha`);
  setText('roi-water', `${waterSavedKL.toLocaleString('en-IN')} kL`);
  setText('roi-savings', `₹${estGain.toLocaleString('en-IN')}`);
  setText('roi-plan', recPlan);
}
updateRoiEstimator();

function selectPlan(planName) {
  const sel = document.getElementById('register-plan');
  if (sel) sel.value = planName;
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  document.getElementById('register-name')?.focus();
}

// ── CTA FORM ─────────────────────────────────────────────
function ctaSubmit(e) {
  e.preventDefault();
  alert('Thank you! Our team will contact you within 24 hours to set up your free trial. 🌾');
  e.target.reset();
}

// ── HELPERS ──────────────────────────────────────────────
function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function setClass(id, cls) {
  const el = document.getElementById(id);
  if (el) el.className = cls;
}

function updateSensorEl(id, base, range, fmt) {
  const el = document.getElementById(id);
  if (!el) return;
  const val = base + (Math.random() - 0.5) * range;
  el.textContent = fmt(val);
}
