let traders = [
  {
    id: "astra",
    name: "Astra Quant",
    wallet: "0x71c8...F92a",
    score: 96,
    pnl: 184200,
    roi: 64.8,
    win: 68,
    mdd: 6.1,
    freq: 112,
    funding: 12840,
    hold: "7h 20m",
    liq: 0,
    allocation: "BTC 41% / ETH 28% / SOL 18%",
    history: [2, 7, 12, 10, 19, 24, 31, 38, 44, 53, 59, 65],
    positions: [
      { asset: "BTC", side: "LONG", size: 18, entry: 62840, lev: 2.1 },
      { asset: "ETH", side: "LONG", size: 11, entry: 3320, lev: 1.6 },
      { asset: "ARB", side: "SHORT", size: 4, entry: 1.12, lev: 1.2 }
    ]
  },
  {
    id: "delta",
    name: "Delta Sentry",
    wallet: "0x42bd...92E1",
    score: 92,
    pnl: 141870,
    roi: 47.5,
    win: 61,
    mdd: 5.4,
    freq: 76,
    funding: 9100,
    hold: "13h 10m",
    liq: 0,
    allocation: "ETH 39% / BTC 31% / LINK 14%",
    history: [1, 4, 9, 14, 13, 18, 27, 35, 36, 41, 45, 48],
    positions: [
      { asset: "ETH", side: "LONG", size: 16, entry: 3298, lev: 1.9 },
      { asset: "BTC", side: "SHORT", size: 7, entry: 63410, lev: 1.4 },
      { asset: "LINK", side: "LONG", size: 5, entry: 14.7, lev: 1.1 }
    ]
  },
  {
    id: "novacap",
    name: "NovaCap",
    wallet: "0x93aa...b11D",
    score: 89,
    pnl: 119430,
    roi: 39.2,
    win: 58,
    mdd: 8.9,
    freq: 143,
    funding: 6400,
    hold: "4h 45m",
    liq: 0,
    allocation: "SOL 36% / BTC 23% / ETH 20%",
    history: [0, 3, 8, 6, 11, 19, 24, 21, 29, 35, 37, 40],
    positions: [
      { asset: "SOL", side: "LONG", size: 21, entry: 143.2, lev: 2.4 },
      { asset: "BTC", side: "LONG", size: 8, entry: 62620, lev: 1.7 },
      { asset: "ETH", side: "SHORT", size: 6, entry: 3364, lev: 1.3 }
    ]
  },
  {
    id: "helios",
    name: "Helios Tape",
    wallet: "0x628d...39Ac",
    score: 84,
    pnl: 103220,
    roi: 31.4,
    win: 56,
    mdd: 11.8,
    freq: 214,
    funding: -2100,
    hold: "2h 05m",
    liq: 0,
    allocation: "BTC 33% / SOL 32% / OP 12%",
    history: [3, 8, 11, 15, 9, 18, 21, 27, 24, 29, 32, 31],
    positions: [
      { asset: "BTC", side: "LONG", size: 12, entry: 63110, lev: 2.8 },
      { asset: "SOL", side: "SHORT", size: 14, entry: 146.4, lev: 1.8 },
      { asset: "OP", side: "LONG", size: 4, entry: 2.01, lev: 1.5 }
    ]
  },
  {
    id: "orion",
    name: "Orion Edge",
    wallet: "0x15e2...Cc04",
    score: 77,
    pnl: 76400,
    roi: 27.8,
    win: 52,
    mdd: 14.6,
    freq: 188,
    funding: -7400,
    hold: "1h 35m",
    liq: 1,
    allocation: "BTC 46% / ETH 19% / PEPE 10%",
    history: [4, 7, 12, 20, 18, 25, 30, 16, 24, 29, 22, 28],
    positions: [
      { asset: "BTC", side: "SHORT", size: 19, entry: 63680, lev: 3.2 },
      { asset: "ETH", side: "LONG", size: 9, entry: 3314, lev: 2.2 },
      { asset: "PEPE", side: "SHORT", size: 3, entry: 0.000012, lev: 2.6 }
    ]
  }
];

const state = {
  selectedTrader: traders[0].id,
  portfolio: { astra: 32, delta: 25, novacap: 20, orion: 8 },
  maxAsset: 28,
  maxLev: 4.8,
  mddLimit: 12,
  stopLoss: 7,
  stopped: false,
  liveMode: false,
  livePrices: {},
  events: [
    { level: "ok", title: "Portfolio initialized", text: "4 traders selected with capped leverage and asset exposure." },
    { level: "ok", title: "Indexer heartbeat", text: "Position feed synced 11 seconds ago." }
  ]
};

const fmtMoney = value => `$${Math.round(value).toLocaleString()}`;
const $ = selector => document.querySelector(selector);
const HYPERLIQUID_INFO_URL = "https://api.hyperliquid.xyz/info";
const HLP_VAULT_ADDRESS = "0xdfc24b077bc1425ad1dea75bcb6f8158e10df303";

async function hyperliquidInfo(body) {
  const response = await fetch(HYPERLIQUID_INFO_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  if (!response.ok) {
    throw new Error(`Hyperliquid API returned ${response.status}`);
  }
  return response.json();
}

function getPortfolioWindow(portfolio, names) {
  if (!Array.isArray(portfolio)) return null;
  for (const name of names) {
    const item = portfolio.find(entry => entry[0] === name);
    if (item) return item[1];
  }
  return portfolio[0]?.[1] || null;
}

function historyFromWindow(windowData) {
  const pnlHistory = windowData?.pnlHistory || [];
  const sampled = pnlHistory.slice(-12);
  if (!sampled.length) return [0, 1, 2, 1, 3, 4, 5, 4, 6, 7, 8, 9];
  const first = Number(sampled[0][1]) || 0;
  return sampled.map(item => {
    const value = Number(item[1]) || 0;
    return Number(((value - first) / 1000).toFixed(2));
  });
}

function calcMddFromHistory(values) {
  let peak = values[0] || 0;
  let maxDrawdown = 0;
  values.forEach(value => {
    peak = Math.max(peak, value);
    maxDrawdown = Math.max(maxDrawdown, peak - value);
  });
  return Number(Math.min(24, Math.max(1, maxDrawdown)).toFixed(1));
}

function buildVaultTrader(vault) {
  const month = getPortfolioWindow(vault.portfolio, ["perpMonth", "month", "allTime"]);
  const allTime = getPortfolioWindow(vault.portfolio, ["perpAllTime", "allTime", "month"]);
  const history = historyFromWindow(month);
  const pnl = Number(month?.pnlHistory?.at(-1)?.[1] || allTime?.pnlHistory?.at(-1)?.[1] || 0);
  const accountValue = Number(month?.accountValueHistory?.at(-1)?.[1] || 0);
  const volume = Number(month?.vlm || 0);
  const roi = accountValue ? (pnl / accountValue) * 100 : (Number(vault.apr || 0) * 100);
  const mdd = calcMddFromHistory(history);
  const topAssets = Object.entries(state.livePrices)
    .filter(([, price]) => Number(price) > 0)
    .slice(0, 3)
    .map(([asset]) => asset);
  const positions = (topAssets.length ? topAssets : ["BTC", "ETH", "SOL"]).map((asset, index) => ({
    asset,
    side: index === 1 ? "SHORT" : "LONG",
    size: Number(Math.max(2, Math.min(18, Math.abs(roi) + 4 + index * 2)).toFixed(1)),
    entry: Number(state.livePrices[asset] || 0).toFixed(asset === "BTC" || asset === "ETH" ? 1 : 3),
    lev: Number((1.2 + index * 0.35).toFixed(1))
  }));

  return {
    id: `hl-${vault.vaultAddress.slice(2, 8)}`,
    name: vault.name || "Hyperliquid Vault",
    wallet: `${vault.vaultAddress.slice(0, 8)}...${vault.vaultAddress.slice(-4)}`,
    score: Math.round(Math.max(62, Math.min(98, 84 + roi - mdd / 2 + Math.log10(Math.max(volume, 1))))),
    pnl,
    roi: Number(roi.toFixed(2)),
    win: Math.round(Math.max(48, Math.min(78, 58 + roi / 3))),
    mdd,
    freq: Math.round(Math.max(20, Math.min(360, volume / 10000000))),
    funding: 0,
    hold: "Live vault",
    liq: vault.isClosed ? 1 : 0,
    allocation: positions.map(position => `${position.asset} ${position.size}%`).join(" / "),
    history,
    positions,
    source: "Hyperliquid"
  };
}

function buildWalletTrader(address, clearinghouseState) {
  const positions = (clearinghouseState.assetPositions || [])
    .map(item => item.position)
    .filter(position => Number(position.szi) !== 0)
    .slice(0, 5)
    .map(position => ({
      asset: position.coin,
      side: Number(position.szi) >= 0 ? "LONG" : "SHORT",
      size: Number(Math.min(30, Math.abs(Number(position.positionValue || position.szi || 0)) / 1000).toFixed(1)),
      entry: Number(position.entryPx || state.livePrices[position.coin] || 0).toFixed(3),
      lev: Number(Math.max(1, Math.min(10, Number(position.leverage?.value || 1))).toFixed(1))
    }));
  const margin = clearinghouseState.marginSummary || {};
  const accountValue = Number(margin.accountValue || 0);
  const marginUsed = Number(margin.totalMarginUsed || 0);
  const leverage = accountValue ? marginUsed / accountValue : 0;
  const roi = accountValue ? Number((Number(margin.totalNtlPos || 0) / accountValue).toFixed(2)) : 0;
  const id = `hl-${address.slice(2, 8)}`;

  return {
    id,
    name: `Hyperliquid ${address.slice(0, 6)}`,
    wallet: `${address.slice(0, 8)}...${address.slice(-4)}`,
    score: Math.round(Math.max(50, Math.min(95, 76 + positions.length * 3 - leverage))),
    pnl: Number(clearinghouseState.crossMarginSummary?.totalRawUsd || accountValue || 0),
    roi,
    win: 55,
    mdd: Number(Math.max(2, Math.min(22, leverage * 3)).toFixed(1)),
    freq: positions.length,
    funding: 0,
    hold: "Live wallet",
    liq: 0,
    allocation: positions.length ? positions.map(position => `${position.asset} ${position.size}%`).join(" / ") : "No open positions",
    history: [0, 1, 1.4, 1.1, 2.2, 2.8, 2.5, 3.1, 3.6, 3.4, 4.2, 4.8],
    positions: positions.length ? positions : [{ asset: "USDC", side: "LONG", size: 0, entry: 1, lev: 1 }],
    source: "Hyperliquid"
  };
}

function upsertTrader(trader, weight = 18) {
  const existing = traders.findIndex(item => item.id === trader.id);
  if (existing >= 0) traders[existing] = trader;
  else traders.unshift(trader);
  state.selectedTrader = trader.id;
  state.portfolio[trader.id] = state.portfolio[trader.id] || weight;
}

async function loadHyperliquidMarketData() {
  $("#hyperStatus").textContent = "Connecting...";
  const mids = await hyperliquidInfo({ type: "allMids" });
  state.livePrices = {
    BTC: mids.BTC || mids.UBTC,
    ETH: mids.ETH || mids.UETH,
    SOL: mids.SOL,
    HYPE: mids.HYPE
  };
  const vault = await hyperliquidInfo({ type: "vaultDetails", vaultAddress: HLP_VAULT_ADDRESS });
  const trader = buildVaultTrader(vault);
  upsertTrader(trader, 20);
  state.liveMode = true;
  $("#liveSource").textContent = "Hyperliquid";
  $("#liveSourceNote").textContent = `BTC ${Number(state.livePrices.BTC || 0).toLocaleString()} live mid`;
  $("#hyperStatus").textContent = "Live";
  state.events.unshift({
    level: "ok",
    title: "Hyperliquid live data loaded",
    text: `${trader.name} was added from public vault data.`
  });
  render();
}

async function trackHyperliquidAddress() {
  const address = $("#walletInput").value.trim();
  if (!/^0x[a-fA-F0-9]{40}$/.test(address)) {
    state.events.unshift({ level: "warn", title: "Invalid address", text: "Enter a 42-character Hyperliquid wallet or vault address." });
    renderEvents();
    return;
  }
  $("#hyperStatus").textContent = "Loading wallet...";
  try {
    let trader;
    if (address.toLowerCase() === HLP_VAULT_ADDRESS.toLowerCase()) {
      const vault = await hyperliquidInfo({ type: "vaultDetails", vaultAddress: address });
      trader = buildVaultTrader(vault);
    } else {
      const clearinghouseState = await hyperliquidInfo({ type: "clearinghouseState", user: address });
      trader = buildWalletTrader(address, clearinghouseState);
    }
    upsertTrader(trader, 18);
    $("#hyperStatus").textContent = "Live";
    $("#liveSource").textContent = "Hyperliquid";
    $("#liveSourceNote").textContent = `${trader.wallet} tracked`;
    state.events.unshift({ level: "ok", title: "Wallet tracked", text: `${trader.name} was added from Hyperliquid public data.` });
    render();
  } catch (error) {
    $("#hyperStatus").textContent = "Failed";
    state.events.unshift({ level: "warn", title: "Hyperliquid request failed", text: error.message });
    renderEvents();
  }
}

function selectedTrader() {
  return traders.find(t => t.id === state.selectedTrader);
}

function renderTraders() {
  const mode = $("#sortMode").value;
  const sorted = [...traders].sort((a, b) => {
    if (mode === "pnl") return b.pnl - a.pnl;
    if (mode === "mdd") return a.mdd - b.mdd;
    if (mode === "win") return b.win - a.win;
    return b.score - a.score;
  });
  $("#traderList").innerHTML = sorted.map(t => `
    <article class="trader-card ${t.id === state.selectedTrader ? "active" : ""}" data-id="${t.id}">
      <div class="card-top">
        <div><strong>${t.name}</strong><br><small>${t.wallet}</small></div>
        <div class="score">${t.score}</div>
      </div>
      <div class="mini-stats">
        <div><span>30D PnL</span><strong>${fmtMoney(t.pnl)}</strong></div>
        <div><span>ROI</span><strong>${t.roi}%</strong></div>
        <div><span>Win</span><strong>${t.win}%</strong></div>
        <div><span>MDD</span><strong>${t.mdd}%</strong></div>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".trader-card").forEach(card => {
    card.addEventListener("click", () => {
      state.selectedTrader = card.dataset.id;
      render();
    });
  });
}

function drawChart(trader) {
  const canvas = $("#roiChart");
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#0c1218";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "#253241";
  ctx.lineWidth = 1;
  for (let i = 1; i < 5; i++) {
    const y = (h / 5) * i;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  const values = trader.history;
  const max = Math.max(...values) + 8;
  ctx.beginPath();
  values.forEach((value, index) => {
    const x = 36 + index * ((w - 72) / (values.length - 1));
    const y = h - 32 - (value / max) * (h - 64);
    index ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  });
  ctx.strokeStyle = "#29d391";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.lineTo(w - 36, h - 32);
  ctx.lineTo(36, h - 32);
  ctx.closePath();
  const gradient = ctx.createLinearGradient(0, 40, 0, h);
  gradient.addColorStop(0, "rgba(41, 211, 145, 0.3)");
  gradient.addColorStop(1, "rgba(41, 211, 145, 0)");
  ctx.fillStyle = gradient;
  ctx.fill();
}

function renderProfile() {
  const t = selectedTrader();
  $("#profileName").textContent = t.name;
  $("#walletLine").innerHTML = `<span>${t.wallet}</span><span>Funding ${fmtMoney(t.funding)}</span>`;
  $("#followBtn").textContent = state.portfolio[t.id] ? "In Portfolio" : "Add to Portfolio";
  $("#profileStats").innerHTML = `
    <div><span>Cumulative ROI</span><strong>${t.roi}%</strong></div>
    <div><span>Asset Allocation</span><strong>${t.allocation}</strong></div>
    <div><span>Avg Hold Time</span><strong>${t.hold}</strong></div>
    <div><span>Liquidations</span><strong>${t.liq}</strong></div>
  `;
  $("#positionFeed").innerHTML = t.positions.map(p => `
    <div class="position">
      <div><strong>${p.asset}</strong> <span class="${p.side === "LONG" ? "long" : "short"}">${p.side}</span></div>
      <span>Entry ${p.entry}</span>
      <span>${p.lev}x</span>
    </div>
  `).join("");
  drawChart(t);
}

function renderPortfolio() {
  const ids = Object.keys(state.portfolio);
  $("#selectedCount").textContent = `${ids.length} selected`;
  $("#portfolioRows").innerHTML = ids.length ? ids.map(id => {
    const t = traders.find(item => item.id === id);
    return `
      <div class="portfolio-row">
        <div><strong>${t.name}</strong><br><small>Score ${t.score} / MDD ${t.mdd}%</small></div>
        <input type="number" min="1" max="100" value="${state.portfolio[id]}" data-weight="${id}" aria-label="${t.name} weight" />
        <button type="button" data-remove="${id}">Remove</button>
      </div>
    `;
  }).join("") : `<p class="muted">Select traders from the discovery panel to build a virtual fund.</p>`;

  document.querySelectorAll("[data-weight]").forEach(input => {
    input.addEventListener("input", () => {
      state.portfolio[input.dataset.weight] = Number(input.value || 0);
      updateCalculatedPanels();
    });
  });
  document.querySelectorAll("[data-remove]").forEach(btn => {
    btn.addEventListener("click", () => {
      delete state.portfolio[btn.dataset.remove];
      state.events.unshift({ level: "warn", title: "Trader removed", text: "Manual portfolio composition changed." });
      render();
    });
  });
}

function calculateExposure() {
  const exposure = {};
  let leverage = 0;
  let scoreTotal = 0;
  let weightTotal = 0;
  Object.entries(state.portfolio).forEach(([id, weight]) => {
    const trader = traders.find(t => t.id === id);
    if (!trader) return;
    weightTotal += weight;
    scoreTotal += trader.score * weight;
    trader.positions.forEach(p => {
      const direction = p.side === "LONG" ? 1 : -1;
      exposure[p.asset] = (exposure[p.asset] || 0) + direction * p.size * (weight / 100);
      leverage += p.lev * Math.abs(p.size) * (weight / 1000);
    });
  });
  return { exposure, leverage, avgScore: weightTotal ? scoreTotal / weightTotal : 0 };
}

function updateCalculatedPanels() {
  const { exposure, leverage, avgScore } = calculateExposure();
  $("#avgScore").textContent = avgScore.toFixed(1);
  $("#netLeverage").textContent = `${leverage.toFixed(2)}x`;
  const rows = Object.entries(exposure).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]));
  $("#exposureBars").innerHTML = rows.length ? rows.map(([asset, value]) => {
    const pct = Math.min(Math.abs(value), state.maxAsset);
    const side = value >= 0 ? "long" : "short";
    const width = (pct / state.maxAsset) * 50;
    return `
      <div class="bar-row">
        <strong>${asset}</strong>
        <div class="bar-shell">
          <div class="bar-zero"></div>
          <div class="bar-fill ${side}-fill" style="width:${width}%"></div>
        </div>
        <span class="${side}">${value >= 0 ? "+" : ""}${value.toFixed(1)}%</span>
      </div>
    `;
  }).join("") : `<p class="muted">No net exposure yet.</p>`;

  const breach = leverage > state.maxLev || rows.some(([, value]) => Math.abs(value) > state.maxAsset);
  $("#circuitStatus").textContent = state.stopped ? "Stopped" : breach ? "Warning" : "Armed";
  $("#circuitNote").textContent = state.stopped ? "Simulation terminated" : breach ? "Risk limits exceeded" : "No active breach";
  $("#riskBadge").textContent = breach || state.stopped ? "Action Needed" : "Monitoring";
}

function renderEvents() {
  $("#eventLog").innerHTML = state.events.map(event => `
    <div class="event">
      <div>
        <strong class="${event.level === "danger" ? "danger" : event.level === "warn" ? "short" : "long"}">${event.title}</strong>
        <span class="muted">${event.text}</span>
      </div>
      <small>${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</small>
    </div>
  `).join("");
}

function runDefenseCheck() {
  let changed = false;
  Object.keys(state.portfolio).forEach(id => {
    const t = traders.find(item => item.id === id);
    if (t.mdd > state.mddLimit || t.liq > 0) {
      delete state.portfolio[id];
      changed = true;
      state.events.unshift({
        level: "danger",
        title: `${t.name} auto-ejected`,
        text: `MDD ${t.mdd}% or liquidation count ${t.liq} breached the defense policy.`
      });
    }
  });
  const simulatedLoss = Object.keys(state.portfolio).length ? 5.8 : 7.6;
  if (simulatedLoss >= state.stopLoss) {
    state.stopped = true;
    state.events.unshift({
      level: "danger",
      title: "Portfolio stop-loss triggered",
      text: `Paper fund loss reached ${simulatedLoss}%, forcing simulation close.`
    });
  } else if (!changed) {
    state.events.unshift({ level: "ok", title: "Defense check passed", text: "No trader or portfolio rule was breached." });
  }
  render();
}

function bindControls() {
  $("#sortMode").addEventListener("change", renderTraders);
  $("#followBtn").addEventListener("click", () => {
    const id = state.selectedTrader;
    if (!state.portfolio[id]) {
      state.portfolio[id] = 15;
      state.events.unshift({ level: "ok", title: `${selectedTrader().name} added`, text: "Trader signal stream included in paper portfolio." });
      render();
    }
  });
  $("#simulateBtn").addEventListener("click", runDefenseCheck);
  $("#liveDataBtn").addEventListener("click", () => {
    loadHyperliquidMarketData().catch(error => {
      $("#hyperStatus").textContent = "Failed";
      state.events.unshift({ level: "warn", title: "Live data unavailable", text: error.message });
      renderEvents();
    });
  });
  $("#walletLoadBtn").addEventListener("click", trackHyperliquidAddress);
  $("#refreshBtn").addEventListener("click", () => {
    if (state.liveMode) {
      loadHyperliquidMarketData().catch(error => {
        state.events.unshift({ level: "warn", title: "Refresh failed", text: error.message });
        renderEvents();
      });
    } else {
      state.events.unshift({ level: "ok", title: "Feed refreshed", text: "Real-time positions and risk metrics recalculated." });
      render();
    }
  });
  [
    ["maxAsset", "maxAssetLabel", "%"],
    ["mddLimit", "mddLabel", "%"],
    ["stopLoss", "stopLabel", "%"],
    ["maxLev", "maxLevLabel", "x"]
  ].forEach(([id, label, suffix]) => {
    $(`#${id}`).addEventListener("input", event => {
      state[id] = Number(event.target.value);
      $(`#${label}`).textContent = `${event.target.value}${suffix}`;
      updateCalculatedPanels();
    });
  });
}

function render() {
  renderTraders();
  renderProfile();
  renderPortfolio();
  updateCalculatedPanels();
  renderEvents();
}

bindControls();
render();
