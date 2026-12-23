/* =====================================================
   Agri Cloud — Main JavaScript
   ===================================================== */

// ── NAVBAR SCROLL & MOBILE MENU ────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 60);
});

function toggleMenu() {
  const nav = document.getElementById('navbar');
  const mobile = document.getElementById('navMobile');
  const burger = document.querySelector('.nav-burger');
  const open = mobile?.classList.toggle('open') || false;
  nav?.classList.toggle('menu-open', open);
  if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function closeMenu() {
  document.getElementById('navbar')?.classList.remove('menu-open');
  document.getElementById('navMobile')?.classList.remove('open');
  document.querySelector('.nav-burger')?.setAttribute('aria-expanded', 'false');
}

document.addEventListener('click', ev => {
  const nav = document.getElementById('navbar');
  if (nav && nav.classList.contains('menu-open') && !nav.contains(ev.target)) {
    closeMenu();
  }
});

window.addEventListener('resize', () => {
  const isIndic = ['ml', 'hi'].includes(document.documentElement.lang);
  if (window.innerWidth > (isIndic ? 1280 : 1160)) closeMenu();
});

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

function getLangCode() {
  return window.getAgriLang ? window.getAgriLang() : 'en';
}

function getLocaleTag() {
  const l = getLangCode();
  return l === 'ml' ? 'ml-IN' : l === 'hi' ? 'hi-IN' : 'en-US';
}

const CROP_LABELS_I18N = {
  stages: {
    Tillering: { ml: 'ചിനപ്പൊട്ടൽ', hi: 'कल्ले फूटना' },
    Vegetative: { ml: 'വളർച്ച ഘട്ടം', hi: 'वानस्पतिक' },
    Fruiting: { ml: 'കായ്ക്കൽ', hi: 'फलन' },
    Tapping: { ml: 'ടാപ്പിംഗ്', hi: 'टैपिंग' }
  },
  levels: {
    HIGH: { ml: 'ഉയർന്നത്', hi: 'उच्च' },
    MEDIUM: { ml: 'ഇടത്തരം', hi: 'मध्यम' },
    LOW: { ml: 'കുറവ്', hi: 'कम' }
  },
  wxDesc: {
    'Partly Cloudy': { ml: 'ഭാഗികമായി മേഘാവൃതം', hi: 'आंशिक बादल' },
    'Mostly Sunny': { ml: 'കൂടുതലും വെയിൽ', hi: 'अधिकतर धूप' },
    'Heavy Rain': { ml: 'കനത്ത മഴ', hi: 'भारी बारिश' },
    Thunderstorm: { ml: 'ഇടിമിന്നലോടുകൂടിയ മഴ', hi: 'आंधी-तूफ़ान' },
    Clearing: { ml: 'തെളിഞ്ഞുവരുന്നു', hi: 'साफ़ होता मौसम' }
  },
  marketNames: {
    'Rice (Paddy)': { ml: 'നെല്ല്', hi: 'धान' },
    Coconut: { ml: 'തെങ്ങ് / തേങ്ങ', hi: 'नारियल' },
    Turmeric: { ml: 'മഞ്ഞൾ', hi: 'हल्दी' },
    Banana: { ml: 'വാഴക്ക / നേന്ത്രൻ', hi: 'केला' },
    'Small Onion': { ml: 'ചെറിയ ഉള്ളി', hi: 'छोटा प्याज़' },
    Rubber: { ml: 'റബ്ബർ', hi: 'रबड़' },
    Amaranthus: { ml: 'ചീര', hi: 'चौलाई' }
  },
  marketVarieties: {
    Kuruvai: { ml: 'കുറുവായി', hi: 'कुरुवई' },
    'West Coast Tall': { ml: 'വെസ്റ്റ് കോസ്റ്റ് ടോൾ', hi: 'वेस्ट कोस्ट टॉल' },
    'Erode Finger': { ml: 'ഈറോഡ് വിരൽ', hi: 'इरोड फिंगर' },
    Nendran: { ml: 'നേന്ത്രൻ', hi: 'नेंद्रन' },
    'Bangalore Rose': { ml: 'ബാംഗ്ലൂർ റോസ്', hi: 'बेंगलुरु रोज़' },
    'RSS-4': { ml: 'RSS-4', hi: 'RSS-4' },
    'Mixed Leafy': { ml: 'മിക്സ്ഡ് ഇലക്കറി', hi: 'मिश्रित पत्तेदार' }
  },
  marketMarkets: {
    Tiruvalla: { ml: 'തിരുവല്ല', hi: 'तिरुवल्ला' },
    Haripad: { ml: 'ഹരിപ്പാട്', hi: 'हरिपाद' },
    Erode: { ml: 'ഈറോഡ്', hi: 'इरोड' },
    Ernakulam: { ml: 'എറണാകുളം', hi: 'एर्नाकुलम' },
    Kozhikode: { ml: 'കോഴിക്കോട്', hi: 'कोझिकोड' },
    Kottayam: { ml: 'കോട്ടയം', hi: 'कोट्टायम' },
    Kochi: { ml: 'കൊച്ചി', hi: 'कोच्चि' }
  }
};

const WEEKDAYS_SHORT = {
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  ml: ['തിങ്കൾ', 'ചൊവ്വ', 'ബുധൻ', 'വ്യാഴം', 'വെള്ളി', 'ശനി', 'ഞായർ'],
  hi: ['सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि']
};

function locMap(group, text) {
  const lang = getLangCode();
  if (lang === 'en') return text;
  return (CROP_LABELS_I18N[group] && CROP_LABELS_I18N[group][text] && CROP_LABELS_I18N[group][text][lang]) || text;
}

let activeCropKey = 'rice';

function showCrop(key) {
  const data = cropData[key];
  if (!data) return;
  activeCropKey = key;

  // Update tabs
  document.querySelectorAll('.cm-tab').forEach((t, i) => {
    t.classList.toggle('active', ['rice','veg','coconut','rubber'][i] === key);
  });

  const lang = getLangCode();
  const harvestText = data.harvest === 'Ongoing'
    ? (lang === 'ml' ? 'തുടരുന്നു' : lang === 'hi' ? 'निरंतर' : 'Ongoing')
    : data.harvest.replace('days', lang === 'ml' ? 'ദിവസം' : lang === 'hi' ? 'दिन' : 'days');

  // Update stats
  setText('cs-stage', locMap('stages', data.stage));
  setText('cs-harvest', harvestText);
  setText('cs-yield', data.yield);
  setText('cs-health', data.health);
  setText('cs-water', locMap('levels', data.water));
  setText('cs-disease', locMap('levels', data.disease));

  setClass('cs-water', data.water === 'HIGH' ? 'cfs-val amber' : 'cfs-val green');
  setClass('cs-disease', data.disease === 'MEDIUM' ? 'cfs-val amber' : 'cfs-val green');

  // Render chart
  renderMoistureChart(data.moisture);
}

function renderMoistureChart(values) {
  const barsEl = document.getElementById('chart-bars');
  const axisEl = document.getElementById('chart-xaxis');
  const readoutEl = document.getElementById('cm-bar-readout');
  if (!barsEl || !axisEl) return;

  const lang = getLangCode();
  const days = WEEKDAYS_SHORT[lang] || WEEKDAYS_SHORT.en;
  const max = Math.max(...values);
  barsEl.innerHTML = '';
  axisEl.innerHTML = '';

  const showReadout = (idx) => {
    barsEl.querySelectorAll('.chart-bar-item').forEach((b, bi) => b.classList.toggle('active', bi === idx));
    if (readoutEl) readoutEl.textContent = `${days[idx]}: ${values[idx]}%`;
  };

  values.forEach((v, i) => {
    const bar = document.createElement('div');
    bar.className = 'chart-bar-item';
    bar.style.height = ((v / max) * 90) + 'px';
    bar.title = `${days[i]}: ${v}%`;
    bar.setAttribute('role', 'button');
    bar.tabIndex = 0;
    bar.setAttribute('aria-label', `${days[i]} ${v}%`);
    bar.addEventListener('mouseenter', () => showReadout(i));
    bar.addEventListener('click', () => showReadout(i));
    bar.addEventListener('keydown', ev => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        showReadout(i);
      }
    });
    barsEl.appendChild(bar);

    const label = document.createElement('span');
    label.textContent = days[i];
    axisEl.appendChild(label);
  });

  showReadout(values.length - 1);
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
  return date.toLocaleDateString(getLocaleTag(), { weekday: 'long' });
}

const weatherForecast = [
  { dayOffset: 0, icon: '⛅', high: 31, low: 24, desc: 'Partly Cloudy', rain: '15%', today: true },
  { dayOffset: 1, icon: '☀️', high: 33, low: 25, desc: 'Mostly Sunny', rain: '5%' },
  { dayOffset: 2, icon: '🌧️', high: 27, low: 22, desc: 'Heavy Rain', rain: '90%' },
  { dayOffset: 3, icon: '⛈️', high: 25, low: 21, desc: 'Thunderstorm', rain: '85%' },
  { dayOffset: 4, icon: '🌤️', high: 29, low: 23, desc: 'Clearing', rain: '30%' },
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
  const lang = getLangCode();
  const todayLbl = lang === 'ml' ? 'ഇന്ന്' : lang === 'hi' ? 'आज' : 'Today';
  strip.innerHTML = weatherForecast.map(w => {
    const dayName = w.today ? todayLbl : getWeekday(w.dayOffset);
    return `
    <div class="weather-card${w.today ? ' today' : ''}">
      <div class="wc-day">${dayName}</div>
      <div class="wc-icon">${w.icon}</div>
      <div class="wc-temp">${formatTempVal(w.high)} / ${formatTempVal(w.low)}</div>
      <div class="wc-desc">${locMap('wxDesc', w.desc)}</div>
      <div class="wc-rain">🌧️ ${w.rain}</div>
    </div>`;
  }).join('');

  const stormDay = getWeekday(2);
  const alertTitle = document.getElementById('weather-alert-title');
  const alertSub = document.getElementById('weather-alert-sub');
  if (alertTitle) {
    alertTitle.textContent = lang === 'ml'
      ? `കനത്ത മഴ മുന്നറിയിപ്പ് — ${stormDay}`
      : lang === 'hi'
        ? `भारी बारिश अलर्ट — ${stormDay}`
        : `Heavy Rain Alert — ${stormDay} (${stormDay.slice(0, 3).toUpperCase()})`;
  }
  if (alertSub) {
    alertSub.textContent = lang === 'ml'
      ? `${stormDay} 45–60mm മഴ പ്രതീക്ഷിക്കുന്നു. കീടനാശിനി തളിക്കുന്നത് ഒഴിവാക്കുക, ഡ്രെയിനേജ് വൃത്തിയാക്കുക.`
      : lang === 'hi'
        ? `${stormDay} को 45–60mm बारिश की संभावना। कीटनाशक छिड़काव से बचें और जल निकासी साफ़ रखें।`
        : `Expected 45–60mm rainfall on ${stormDay}. Avoid pesticide application. Ensure drainage channels are clear. Harvest ready crops within 36 hours.`;
  }
}
renderWeather();

// ── MARKET PRICES (single source of truth for table & ticker) ───
const marketData = [
  { icon: '🌾', name: 'Rice (Paddy)', variety: 'Kuruvai', price: 2180, unit: 'qtl', change: +49, pct: '2.3%', market: 'Tiruvalla', trend: [5,6,5,7,8,7,8] },
  { icon: '🥥', name: 'Coconut', variety: 'West Coast Tall', price: 18.5, unit: 'unit', change: +0.5, pct: '0.8%', market: 'Haripad', trend: [4,5,6,5,7,6,7] },
  { icon: '🌿', name: 'Turmeric', variety: 'Erode Finger', price: 14200, unit: 'qtl', change: +760, pct: '5.7%', market: 'Erode', trend: [4,5,5,6,7,8,8] },
  { icon: '🍌', name: 'Banana', variety: 'Nendran', price: 3400, unit: 'qtl', change: -48, pct: '1.4%', market: 'Ernakulam', trend: [7,7,6,6,5,5,4] },
  { icon: '🧅', name: 'Small Onion', variety: 'Bangalore Rose', price: 4200, unit: 'qtl', change: -25, pct: '0.6%', market: 'Kozhikode', trend: [6,6,5,6,5,5,4] },
  { icon: '🌳', name: 'Rubber', variety: 'RSS-4', price: 198, unit: 'kg', change: -3, pct: '1.5%', market: 'Kottayam', trend: [8,7,6,7,6,5,5] },
  { icon: '🥬', name: 'Amaranthus', variety: 'Mixed Leafy', price: 1080, unit: 'qtl', change: +32, pct: '3.1%', market: 'Kochi', trend: [3,4,4,5,5,6,7] },
];

function formatCommodityPrice(price) {
  return Number.isInteger(price) ? price.toLocaleString('en-IN') : price.toFixed(2);
}

function renderTicker() {
  const track = document.getElementById('ticker-track');
  if (!track) return;
  const html = marketData.map(row => {
    const up = row.change >= 0;
    const trendHtml = up ? `↑${row.pct}` : `<span class="dn">↓${row.pct}</span>`;
    return `<span class="ticker-item">${row.icon} ${locMap('marketNames', row.name)} (${row.variety}) — <b>₹${formatCommodityPrice(row.price)}/${row.unit}</b> ${trendHtml}</span>`;
  }).join('');
  track.innerHTML = html + html;
}
renderTicker();

let marketFilter = 'all';
let marketQuery = '';
let marketSort = { key: null, dir: 'asc' };

function sortMarketBy(key) {
  if (marketSort.key === key) {
    marketSort.dir = marketSort.dir === 'asc' ? 'desc' : 'asc';
  } else {
    marketSort.key = key;
    marketSort.dir = key === 'market' ? 'asc' : 'desc';
  }
  document.querySelectorAll('.sort-th-btn').forEach(btn => {
    const th = btn.closest('th');
    const ind = btn.querySelector('.sort-ind');
    const active = btn.dataset.sort === marketSort.key;
    btn.classList.toggle('active', active);
    if (th) th.setAttribute('aria-sort', active ? (marketSort.dir === 'asc' ? 'ascending' : 'descending') : 'none');
    if (ind) ind.textContent = active ? (marketSort.dir === 'asc' ? '▲' : '▼') : '↕';
  });
  renderMarket();
}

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
      const hay = `${row.name} ${locMap('marketNames', row.name)} ${row.variety} ${locMap('marketVarieties', row.variety)} ${row.market} ${locMap('marketMarkets', row.market)}`.toLowerCase();
      if (!hay.includes(marketQuery)) return false;
    }
    return true;
  });

  if (marketSort.key) {
    const factor = marketSort.dir === 'asc' ? 1 : -1;
    rows.sort((a, b) => {
      if (marketSort.key === 'market') {
        return locMap('marketMarkets', a.market).localeCompare(locMap('marketMarkets', b.market)) * factor;
      }
      return (a[marketSort.key] - b[marketSort.key]) * factor;
    });
  }

  if (rows.length === 0) {
    const emptyMsg = window.tAgri ? window.tAgri('idx.mkt.empty', 'No commodities match your filter.') : 'No commodities match your filter.';
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:1.4rem">${emptyMsg}</td></tr>`;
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
      <td><strong>${row.icon} ${locMap('marketNames', row.name)}</strong></td>
      <td style="color:var(--text-muted)">${locMap('marketVarieties', row.variety)}</td>
      <td><strong>₹${formatCommodityPrice(row.price)}/${row.unit}</strong></td>
      <td class="${up ? 'price-up' : 'price-down'}">${up ? '▲' : '▼'} ₹${formatCommodityPrice(Math.abs(row.change))}</td>
      <td style="color:var(--text-muted)">${locMap('marketMarkets', row.market)}</td>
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
  const lang = getLangCode();
  const recPlan = ha <= 2
    ? (lang === 'ml' ? 'സ്റ്റാർട്ടർ ട്രയൽ' : lang === 'hi' ? 'स्टार्टर ट्रायल' : 'Starter Trial')
    : (ha <= 5
      ? (lang === 'ml' ? 'പ്രോ (₹499/മാസം)' : lang === 'hi' ? 'प्रो (₹499/माह)' : 'Pro (₹499/mo)')
      : (lang === 'ml' ? 'എന്റർപ്രൈസ്' : lang === 'hi' ? 'एंटरप्राइज' : 'Enterprise'));

  setText('roi-hec-val', `${ha} ha`);
  setText('roi-water', `${waterSavedKL.toLocaleString('en-IN')} kL`);
  setText('roi-savings', `₹${estGain.toLocaleString('en-IN')}`);
  setText('roi-plan', recPlan);
}
updateRoiEstimator();

function syncRegPlanCards(activeVal, pulse) {
  document.querySelectorAll('.reg-plan-card').forEach(card => {
    const isActive = card.dataset.planValue === activeVal;
    card.classList.toggle('active', isActive);
    card.setAttribute('aria-checked', isActive ? 'true' : 'false');
    if (isActive && pulse) {
      card.classList.remove('plan-highlight');
      void card.offsetWidth;
      card.classList.add('plan-highlight');
    }
  });
}

function chooseRegPlan(planName, pulse = false) {
  const sel = document.getElementById('register-plan');
  if (sel) sel.value = planName;
  syncRegPlanCards(planName, pulse);
  updateSelectedPlanPill(false);
}

function updateSelectedPlanPill(pulse) {
  const sel = document.getElementById('register-plan');
  const pill = document.getElementById('selected-plan-pill');
  if (!sel || !pill) return;
  const opt = sel.options[sel.selectedIndex];
  const prefix = window.tAgri ? window.tAgri('idx.plan.selected_prefix', 'Selected plan:') : 'Selected plan:';
  pill.textContent = `${prefix} ${opt ? opt.textContent : sel.value}`;
  pill.classList.add('show');
  syncRegPlanCards(sel.value, pulse);
}

document.getElementById('register-plan')?.addEventListener('change', () => updateSelectedPlanPill(false));
syncRegPlanCards(document.getElementById('register-plan')?.value || 'Pro Farmer (₹499/mo)', false);

window.addEventListener('agri:langchange', () => {
  showCrop(activeCropKey);
  renderWeather();
  renderTicker();
  renderMarket();
  updateRoiEstimator();
  const pill = document.getElementById('selected-plan-pill');
  if (pill && pill.classList.contains('show')) updateSelectedPlanPill(false);
});

function selectPlan(planName) {
  chooseRegPlan(planName, true);
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => document.getElementById('register-name')?.focus({ preventScroll: true }), 450);
}

// ── NAVBAR SCROLLSPY ─────────────────────────────────────
(function initNavScrollSpy() {
  const sectionIds = ['solutions', 'how', 'crops', 'weather', 'pricing', 'about'];
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
  if (!sections.length || typeof IntersectionObserver !== 'function') return;

  const setActiveNav = (activeId) => {
    document.querySelectorAll('.nav-links a, #navMobile a').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
  };

  const spy = new IntersectionObserver(entries => {
    const visible = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
    if (visible.length) setActiveNav(visible[0].target.id);
  }, { rootMargin: '-30% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] });

  sections.forEach(sec => spy.observe(sec));
})();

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
