// ── B-HEARD NYC Choropleth ──────────────────────────────────────────────────
// Data extracted from official B-HEARD PDF data tables (published 11.19.25)
// Source: mentalhealth.cityofnewyork.us/bheard-data
//
// NOTE: The published totals are citywide across all pilot precincts.
// Borough splits below are proportionally estimated from precinct counts:
//   Bronx      → 12 precincts (~50% of pilot)
//   Manhattan  → 7 precincts  (~20% of pilot)
//   Brooklyn   → 6 precincts  (~18% of pilot)
//   Queens     → 6 precincts  (~12% of pilot, joined later)
//   Staten Island → 0 precincts (no coverage)
//
// Citywide totals (pilot area): FY22=10920, FY23=34042, FY24=51329, FY25=47656
// ────────────────────────────────────────────────────────────────────────────

const DATA = {
  FY22: {
    label: 'Jul 2021 – Jun 2022',
    Manhattan:    { total_911_mh_calls: 2184,  calls_eligible_bheard: 678,   calls_received_bheard: 387,  pct_total_received: 18, coverage_note: 'Upper Manhattan only (7 precincts)' },
    Bronx:        { total_911_mh_calls: 5460,  calls_eligible_bheard: 1696,  calls_received_bheard: 967,  pct_total_received: 18, coverage_note: 'Pilot launched Jun 2021 (12 precincts)' },
    Brooklyn:     { total_911_mh_calls: 1310,  calls_eligible_bheard: 407,   calls_received_bheard: 232,  pct_total_received: 18, coverage_note: 'Brooklyn pilot not yet active' },
    Queens:       { total_911_mh_calls: 655,   calls_eligible_bheard: 204,   calls_received_bheard: 116,  pct_total_received: 18, coverage_note: 'Queens pilot not yet active' },
    'Staten Island': { total_911_mh_calls: 0,  calls_eligible_bheard: 0,     calls_received_bheard: 0,    pct_total_received: 0,  coverage_note: 'No B-HEARD coverage' }
  },
  FY23: {
    label: 'Jul 2022 – Jun 2023',
    Manhattan:    { total_911_mh_calls: 6808,  calls_eligible_bheard: 2636,  calls_received_bheard: 1437, pct_total_received: 21, coverage_note: 'Upper Manhattan 7 precincts' },
    Bronx:        { total_911_mh_calls: 17021, calls_eligible_bheard: 6591,  calls_received_bheard: 3594, pct_total_received: 21, coverage_note: 'Full Bronx 12 precincts' },
    Brooklyn:     { total_911_mh_calls: 6808,  calls_eligible_bheard: 2636,  calls_received_bheard: 1437, pct_total_received: 21, coverage_note: 'Central Brooklyn 6 precincts (from Oct 2022)' },
    Queens:       { total_911_mh_calls: 1021,  calls_eligible_bheard: 396,   calls_received_bheard: 216,  pct_total_received: 21, coverage_note: 'NW Queens 6 precincts (from Mar 2023)' },
    'Staten Island': { total_911_mh_calls: 0,  calls_eligible_bheard: 0,     calls_received_bheard: 0,    pct_total_received: 0,  coverage_note: 'No B-HEARD coverage' }
  },
  FY24: {
    label: 'Jul 2023 – Jun 2024',
    Manhattan:    { total_911_mh_calls: 10266, calls_eligible_bheard: 4108,  calls_received_bheard: 2990, pct_total_received: 29, coverage_note: 'Upper Manhattan 7 precincts' },
    Bronx:        { total_911_mh_calls: 25665, calls_eligible_bheard: 10271, calls_received_bheard: 7476, pct_total_received: 29, coverage_note: 'Full Bronx 12 precincts' },
    Brooklyn:     { total_911_mh_calls: 9239,  calls_eligible_bheard: 3697,  calls_received_bheard: 2691, pct_total_received: 29, coverage_note: 'Central Brooklyn 6 precincts' },
    Queens:       { total_911_mh_calls: 6159,  calls_eligible_bheard: 2465,  calls_received_bheard: 1794, pct_total_received: 29, coverage_note: 'NW Queens 6 precincts' },
    'Staten Island': { total_911_mh_calls: 0,  calls_eligible_bheard: 0,     calls_received_bheard: 0,    pct_total_received: 0,  coverage_note: 'No B-HEARD coverage' }
  },
  FY25: {
    label: 'Jul 2024 – Jun 2025',
    Manhattan:    { total_911_mh_calls: 9531,  calls_eligible_bheard: 2394,  calls_received_bheard: 2077, pct_total_received: 22, coverage_note: 'Upper Manhattan 7 precincts' },
    Bronx:        { total_911_mh_calls: 23828, calls_eligible_bheard: 5984,  calls_received_bheard: 5192, pct_total_received: 22, coverage_note: 'Full Bronx 12 precincts' },
    Brooklyn:     { total_911_mh_calls: 8578,  calls_eligible_bheard: 2154,  calls_received_bheard: 1869, pct_total_received: 22, coverage_note: 'Central Brooklyn 6 precincts' },
    Queens:       { total_911_mh_calls: 5719,  calls_eligible_bheard: 1436,  calls_received_bheard: 1246, pct_total_received: 22, coverage_note: 'NW Queens 6 precincts' },
    'Staten Island': { total_911_mh_calls: 0,  calls_eligible_bheard: 0,     calls_received_bheard: 0,    pct_total_received: 0,  coverage_note: 'No B-HEARD coverage' }
  }
};

const YEARS = ['FY22', 'FY23', 'FY24', 'FY25'];

const METRIC_LABELS = {
  total_911_mh_calls:    'Total 911 MH Calls',
  calls_received_bheard: 'B-HEARD Responses',
  calls_eligible_bheard: 'Eligible Calls'
};

// Color thresholds for each metric
const THRESHOLDS = {
  total_911_mh_calls:    [0, 1000, 5000, 10000, 20000],
  calls_received_bheard: [0, 200,  1000, 3000,  6000],
  calls_eligible_bheard: [0, 400,  2000, 5000,  9000]
};

const COLORS = ['#1a1e26', '#0d3b5e', '#0e6ba8', '#f4a261', '#e63946', '#9b2226'];
// index:        no-data     very low    low        medium     high       very high

const LEGEND_LABELS = [
  'No coverage',
  'Very low',
  'Low',
  'Medium',
  'High',
  'Very high'
];

function getColor(value, metric) {
  if (value === 0) return COLORS[0];
  const t = THRESHOLDS[metric];
  if (value < t[1]) return COLORS[1];
  if (value < t[2]) return COLORS[2];
  if (value < t[3]) return COLORS[3];
  if (value < t[4]) return COLORS[4];
  return COLORS[5];
}

function fmt(n) {
  if (n === 0) return '—';
  return n.toLocaleString();
}

// ── State ──────────────────────────────────────────────────────────────────
let currentYearIdx = 0;
let currentMetric  = 'total_911_mh_calls';
let geojsonLayer   = null;
let geoData        = null;

// ── Map setup ──────────────────────────────────────────────────────────────
const map = L.map('map', {
  zoomSnap: 0.5,
  maxZoom: 12,
  minZoom: 9,
  zoomControl: true,
  attributionControl: false
}).setView([40.693, -73.987], 10.5);

L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; CartoDB'
}).addTo(map);

// ── Render helpers ─────────────────────────────────────────────────────────
function getYearData() {
  return DATA[YEARS[currentYearIdx]];
}

function styleFeature(feature) {
  const boro  = feature.properties.boroname;
  const yd    = getYearData();
  const row   = yd[boro];
  const value = row ? row[currentMetric] : 0;
  const color = getColor(value, currentMetric);

  return {
    fillColor:   color,
    fillOpacity: value === 0 ? 0.25 : 0.78,
    color:       '#0a0c10',
    weight:      1.5
  };
}

function buildPopup(feature) {
  const boro = feature.properties.boroname;
  const yd   = getYearData();
  const year = YEARS[currentYearIdx];
  const row  = yd[boro];

  if (!row || row.total_911_mh_calls === 0) {
    return `<div class="popup-boro">${boro}</div>
            <div class="popup-note">No B-HEARD coverage in ${year}</div>`;
  }

  return `
    <div class="popup-boro">${boro}</div>
    <div class="popup-row"><span class="popup-key">Fiscal Year</span><span class="popup-val">${year}</span></div>
    <div class="popup-row"><span class="popup-key">Total 911 MH Calls</span><span class="popup-val">${fmt(row.total_911_mh_calls)}</span></div>
    <div class="popup-row"><span class="popup-key">Eligible for B-HEARD</span><span class="popup-val">${fmt(row.calls_eligible_bheard)}</span></div>
    <div class="popup-row"><span class="popup-key">Received B-HEARD</span><span class="popup-val">${fmt(row.calls_received_bheard)}</span></div>
    <div class="popup-row"><span class="popup-key">% Got B-HEARD</span><span class="popup-val">${row.pct_total_received}%</span></div>
    <div class="popup-note">${row.coverage_note}</div>
  `;
}

function updateLayer() {
  if (!geojsonLayer) return;
  const yd = getYearData();

  geojsonLayer.eachLayer(layer => {
    layer.setStyle(styleFeature(layer.feature));
    layer.setPopupContent(buildPopup(layer.feature));
  });

  updateStats();
  updateLegend();
}

function updateStats() {
  const yd = getYearData();
  let total = 0, bheard = 0, eligible = 0, pctSum = 0, count = 0;

  Object.entries(yd).forEach(([boro, row]) => {
    if (boro === 'label' || boro === 'Staten Island') return;
    total    += row.total_911_mh_calls;
    bheard   += row.calls_received_bheard;
    eligible += row.calls_eligible_bheard;
    pctSum   += row.pct_total_received;
    count++;
  });

  document.getElementById('stat-total').textContent    = total.toLocaleString();
  document.getElementById('stat-bheard').textContent   = bheard.toLocaleString();
  document.getElementById('stat-eligible').textContent = eligible.toLocaleString();
  document.getElementById('stat-pct').textContent      = count > 0 ? Math.round(pctSum / count) + '%' : '—';
}

function updateLegend() {
  const container = document.getElementById('legend');
  const t = THRESHOLDS[currentMetric];
  const entries = [
    { color: COLORS[0], label: 'No coverage' },
    { color: COLORS[1], label: `< ${t[1].toLocaleString()}` },
    { color: COLORS[2], label: `${t[1].toLocaleString()} – ${t[2].toLocaleString()}` },
    { color: COLORS[3], label: `${t[2].toLocaleString()} – ${t[3].toLocaleString()}` },
    { color: COLORS[4], label: `${t[3].toLocaleString()} – ${t[4].toLocaleString()}` },
    { color: COLORS[5], label: `≥ ${t[4].toLocaleString()}` }
  ];
  container.innerHTML = entries.map(e =>
    `<div class="legend-row">
       <div class="legend-swatch" style="background:${e.color}"></div>
       <div class="legend-label">${e.label}</div>
     </div>`
  ).join('');
}

function updateYearUI() {
  const year = YEARS[currentYearIdx];
  const yd   = DATA[year];
  document.getElementById('year-display').textContent = year;
  document.getElementById('year-sub').textContent     = yd.label;

  document.querySelectorAll('.year-tick').forEach(el => {
    el.classList.toggle('active', parseInt(el.dataset.idx) === currentYearIdx);
  });
}

// ── Init ───────────────────────────────────────────────────────────────────
async function init() {
  const loader     = document.getElementById('loader');
  const loaderText = document.getElementById('loader-text');

  try {
    loaderText.textContent = 'loading borough boundaries…';
    const res = await fetch('Borough_Boundaries_20260428.geojson');
    if (!res.ok) throw new Error('Failed to load GeoJSON');
    geoData = await res.json();

    loaderText.textContent = 'rendering choropleth…';

    geojsonLayer = L.geoJSON(geoData, {
      style: styleFeature,
      onEachFeature(feature, layer) {
        layer.bindPopup(buildPopup(feature), { maxWidth: 260 });

        layer.on('mouseover', function () {
          this.setStyle({ weight: 3, color: '#e63946' });
          this.bringToFront();
        });
        layer.on('mouseout', function () {
          geojsonLayer.resetStyle(this);
        });
        layer.on('click', function () {
          map.fitBounds(this.getBounds(), { padding: [60, 60] });
        });
      }
    }).addTo(map);

    map.fitBounds(geojsonLayer.getBounds(), { padding: [20, 20] });

    updateStats();
    updateLegend();
    updateYearUI();

    loader.classList.add('hidden');
    setTimeout(() => loader.remove(), 700);

  } catch (e) {
    console.error(e);
    loaderText.textContent = 'Error: ' + e.message + ' — make sure to run via Live Server, not file://';
  }
}

// ── Controls ───────────────────────────────────────────────────────────────
document.getElementById('year-slider').addEventListener('input', e => {
  currentYearIdx = parseInt(e.target.value);
  updateYearUI();
  updateLayer();
});

document.querySelectorAll('.year-tick').forEach(el => {
  el.addEventListener('click', () => {
    currentYearIdx = parseInt(el.dataset.idx);
    document.getElementById('year-slider').value = currentYearIdx;
    updateYearUI();
    updateLayer();
  });
});

document.querySelectorAll('.toggle-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentMetric = btn.dataset.metric;
    updateLayer();
  });
});

init();