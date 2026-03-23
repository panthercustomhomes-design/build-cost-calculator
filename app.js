const BASE_RANGES = {
  dallas: { low: 165, mid: 210, high: 290 },
  houston: { low: 160, mid: 205, high: 275 },
  austin: { low: 175, mid: 225, high: 320 },
  'san-antonio': { low: 155, mid: 195, high: 260 },
  rural: { low: 135, mid: 170, high: 230 },
};

const QUALITY_MULTIPLIER = {
  standard: 1,
  upgraded: 1.15,
  luxury: 1.35,
};

const STORY_MULTIPLIER = {
  1: 1,
  2: 1.06,
  3: 1.13,
};

const GARAGE_COST = {
  none: 0,
  1: 19000,
  2: 34000,
  3: 47000,
};

const LAND_ALLOWANCE = {
  dallas: 90000,
  houston: 70000,
  austin: 120000,
  'san-antonio': 60000,
  rural: 30000,
};

const formatMoney = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

const form = document.getElementById('estimator-form');
const results = document.getElementById('results');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const region = document.getElementById('region').value;
  const quality = document.getElementById('quality').value;
  const sqft = Number(document.getElementById('sqft').value);
  const stories = document.getElementById('stories').value;
  const garage = document.getElementById('garage').value;
  const includeLand = document.getElementById('land').value === 'true';

  const range = BASE_RANGES[region];
  const qualityMultiplier = QUALITY_MULTIPLIER[quality];
  const storyMultiplier = STORY_MULTIPLIER[stories];
  const garageCost = GARAGE_COST[garage];
  const landCost = includeLand ? LAND_ALLOWANCE[region] : 0;

  const lowPerSqft = range.low * qualityMultiplier * storyMultiplier;
  const midPerSqft = range.mid * qualityMultiplier * storyMultiplier;
  const highPerSqft = range.high * qualityMultiplier * storyMultiplier;

  const lowTotal = lowPerSqft * sqft + garageCost + landCost;
  const midTotal = midPerSqft * sqft + garageCost + landCost;
  const highTotal = highPerSqft * sqft + garageCost + landCost;

  results.innerHTML = `
    <h2>Estimated budget</h2>
    <div class="result-grid">
      <article class="result-card">
        <h3>Low estimate</h3>
        <p>${formatMoney(lowTotal)}</p>
      </article>
      <article class="result-card">
        <h3>Mid estimate</h3>
        <p>${formatMoney(midTotal)}</p>
      </article>
      <article class="result-card">
        <h3>High estimate</h3>
        <p>${formatMoney(highTotal)}</p>
      </article>
    </div>
    <p class="breakdown">
      Effective build cost per sqft: <strong>${formatMoney(lowPerSqft)}–${formatMoney(highPerSqft)}</strong><br/>
      Includes garage allowance of <strong>${formatMoney(garageCost)}</strong>${includeLand ? ` and land allowance of <strong>${formatMoney(landCost)}</strong>` : ''}.
    </p>
  `;
});
