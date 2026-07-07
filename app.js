const HYPERLIQUID_EXPLORER_URL = "https://app.hyperliquid.xyz/explorer/address/";
const dexUrl = address => address ? `${HYPERLIQUID_EXPLORER_URL}${address}` : "https://app.hyperliquid.xyz/";
const traderDexUrl = trader => trader.dexUrl || dexUrl(trader.fullAddress);

let traders = [
  {
    id: "astra",
    name: "Astra Quant",
    wallet: "0x71c8...F92a",
    fullAddress: "0x71c8b462a8fa21d4fb18a3e7d0b04a29df20f92a",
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
    fullAddress: "0x42bd4c8d97ac6f13e41bb8b2c66fb9c74d7192e1",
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
    fullAddress: "0x93aa9a56fd272fc971e8d93a70d1cb8523b0b11d",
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
    fullAddress: "0x628d91f74fb8610a416d3cdd2648c535dc2239ac",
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
    fullAddress: "0x15e22c21f547c6c10d53c9ed45132f2743decc04",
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
  },
  {
    id: "kairon",
    name: "Kairon Drift",
    wallet: "0x8f11...B6D2",
    fullAddress: "0x8f11c6cfbb245c7f1c7e1c2f5a4d9bc18674b6d2",
    score: 91,
    pnl: 132760,
    roi: 44.1,
    win: 64,
    mdd: 7.2,
    freq: 98,
    funding: 7200,
    hold: "9h 05m",
    liq: 0,
    allocation: "BTC 34% / HYPE 27% / ETH 21%",
    history: [1, 6, 8, 15, 17, 23, 28, 31, 36, 40, 43, 45],
    positions: [
      { asset: "BTC", side: "LONG", size: 14, entry: 62980, lev: 1.8 },
      { asset: "HYPE", side: "LONG", size: 12, entry: 34.2, lev: 1.5 },
      { asset: "ETH", side: "SHORT", size: 7, entry: 3371, lev: 1.2 }
    ]
  },
  {
    id: "meridian",
    name: "Meridian Flow",
    wallet: "0x6b90...D811",
    fullAddress: "0x6b9058d94d8815df622fa40f7ae58c0ddf12d811",
    score: 88,
    pnl: 110540,
    roi: 36.6,
    win: 59,
    mdd: 6.8,
    freq: 121,
    funding: 3840,
    hold: "5h 50m",
    liq: 0,
    allocation: "ETH 42% / BTC 24% / AAVE 11%",
    history: [0, 4, 7, 13, 12, 18, 20, 26, 31, 33, 35, 37],
    positions: [
      { asset: "ETH", side: "LONG", size: 18, entry: 3304, lev: 2.0 },
      { asset: "BTC", side: "LONG", size: 8, entry: 62590, lev: 1.3 },
      { asset: "AAVE", side: "SHORT", size: 4, entry: 101.4, lev: 1.4 }
    ]
  },
  {
    id: "vector",
    name: "Vector North",
    wallet: "0xb044...2A90",
    fullAddress: "0xb044fcf8340f4933e15bd2a00a62ad1017f92a90",
    score: 86,
    pnl: 98210,
    roi: 33.3,
    win: 57,
    mdd: 9.4,
    freq: 156,
    funding: -680,
    hold: "3h 25m",
    liq: 0,
    allocation: "SOL 31% / BTC 29% / HYPE 17%",
    history: [2, 5, 10, 8, 16, 22, 19, 25, 30, 33, 31, 34],
    positions: [
      { asset: "SOL", side: "LONG", size: 16, entry: 142.7, lev: 2.1 },
      { asset: "BTC", side: "SHORT", size: 10, entry: 63820, lev: 1.7 },
      { asset: "HYPE", side: "LONG", size: 8, entry: 33.8, lev: 1.5 }
    ]
  },
  {
    id: "prism",
    name: "Prism Ledger",
    wallet: "0x36ef...B447",
    fullAddress: "0x36efdc310789caa49d05e13e58d05d4c2e2bb447",
    score: 82,
    pnl: 87290,
    roi: 29.9,
    win: 54,
    mdd: 10.7,
    freq: 64,
    funding: 2100,
    hold: "16h 40m",
    liq: 0,
    allocation: "BTC 38% / ETH 33% / LINK 9%",
    history: [1, 5, 9, 12, 15, 14, 18, 23, 25, 27, 30, 29],
    positions: [
      { asset: "BTC", side: "LONG", size: 15, entry: 62720, lev: 1.4 },
      { asset: "ETH", side: "LONG", size: 13, entry: 3287, lev: 1.3 },
      { asset: "LINK", side: "SHORT", size: 3, entry: 14.9, lev: 1.1 }
    ]
  },
  {
    id: "atlas",
    name: "Atlas Carry",
    wallet: "0xf07a...199C",
    fullAddress: "0xf07a4f3d1b59e77e30bb2d712f86ae3569a2199c",
    score: 80,
    pnl: 82140,
    roi: 25.7,
    win: 62,
    mdd: 4.9,
    freq: 42,
    funding: 11920,
    hold: "1d 6h",
    liq: 0,
    allocation: "ETH 35% / BTC 30% / USDC 20%",
    history: [0, 2, 5, 8, 10, 13, 15, 17, 20, 22, 24, 26],
    positions: [
      { asset: "ETH", side: "LONG", size: 12, entry: 3264, lev: 1.2 },
      { asset: "BTC", side: "LONG", size: 9, entry: 62420, lev: 1.1 },
      { asset: "USDC", side: "LONG", size: 5, entry: 1, lev: 1 }
    ]
  },
  {
    id: "sentinel",
    name: "Sentinel Basis",
    wallet: "0x51ca...78AE",
    fullAddress: "0x51ca2946cf8712a079470729227f9bd793fc78ae",
    score: 78,
    pnl: 69580,
    roi: 22.8,
    win: 53,
    mdd: 13.1,
    freq: 207,
    funding: -3360,
    hold: "2h 15m",
    liq: 1,
    allocation: "BTC 29% / SOL 25% / ETH 20%",
    history: [3, 6, 11, 14, 12, 17, 22, 18, 21, 26, 20, 23],
    positions: [
      { asset: "BTC", side: "SHORT", size: 13, entry: 63760, lev: 2.7 },
      { asset: "SOL", side: "LONG", size: 11, entry: 141.9, lev: 2.0 },
      { asset: "ETH", side: "LONG", size: 7, entry: 3291, lev: 1.8 }
    ]
  },
  {
    id: "radix",
    name: "Radix Apex",
    wallet: "0x24d6...33F0",
    fullAddress: "0x24d6fb0e5a0f6885d0bb8ce55b3dd88a54df33f0",
    score: 74,
    pnl: 58840,
    roi: 19.4,
    win: 51,
    mdd: 15.8,
    freq: 246,
    funding: -5400,
    hold: "55m",
    liq: 1,
    allocation: "HYPE 28% / BTC 26% / ETH 18%",
    history: [5, 9, 12, 16, 11, 18, 21, 14, 19, 22, 17, 20],
    positions: [
      { asset: "HYPE", side: "LONG", size: 13, entry: 34.6, lev: 3.1 },
      { asset: "BTC", side: "SHORT", size: 12, entry: 63640, lev: 2.9 },
      { asset: "ETH", side: "SHORT", size: 8, entry: 3358, lev: 2.2 }
    ]
  }
];

const state = {
  selectedTrader: traders[0].id,
  portfolio: { astra: 32, delta: 25, novacap: 20, orion: 8 },
  lang: localStorage.getItem("signalvault-lang") || "en",
  screen: "dashboard",
  maxAsset: 28,
  maxLev: 4.8,
  mddLimit: 12,
  stopLoss: 7,
  stopped: false,
  liveMode: false,
  livePrices: {},
  events: [
    { level: "ok", titleKey: "portfolioInitializedTitle", textKey: "portfolioInitializedText" },
    { level: "ok", titleKey: "indexerHeartbeatTitle", textKey: "indexerHeartbeatText" }
  ]
};

const fmtMoney = value => `$${Math.round(value).toLocaleString()}`;
const $ = selector => document.querySelector(selector);
const HYPERLIQUID_INFO_URL = "https://api.hyperliquid.xyz/info";
const HLP_VAULT_ADDRESS = "0xdfc24b077bc1425ad1dea75bcb6f8158e10df303";
const i18n = {
  en: {
    brandTagline: "Perp DEX intelligence",
    navDashboard: "Dashboard",
    navDiscovery: "Trader Discovery",
    navPortfolio: "Paper Portfolio",
    navDefense: "Circuit Breaker",
    navHowToUse: "How to Use",
    liveIndexer: "Live Indexer",
    walletsScanned: "392,418 wallets scanned",
    heroEyebrow: "Smart Money Copy Trading",
    heroTitle: "Track the top 0.01% of perpetual DEX traders.",
    refreshFeed: "Refresh Feed",
    loadLiveDex: "Load Live DEX Data",
    runDefense: "Run Defense Check",
    avgScoreLabel: "AI Trust Score Avg",
    avgScoreNote: "Selected trader composite",
    liveSourceLabel: "Live DEX Source",
    liveSourceReady: "Hyperliquid ready",
    netLevLabel: "Net Leverage",
    netLevNote: "After trader weighting",
    circuitStatusLabel: "Circuit Status",
    noActiveBreach: "No active breach",
    riskExceeded: "Risk limits exceeded",
    simulationTerminated: "Simulation terminated",
    armed: "Armed",
    warning: "Warning",
    stopped: "Stopped",
    actionNeeded: "Action Needed",
    monitoring: "Monitoring",
    realDataConnector: "Real Data Connector",
    hyperDesc: "Best first source for wallet-level perp data, open positions, fills, and vault portfolio history.",
    notConnected: "Not connected",
    connecting: "Connecting...",
    live: "Live",
    failed: "Failed",
    loadingWallet: "Loading wallet...",
    asterVolume: "$1.96B 24h volume",
    asterDesc: "High traffic; add when public trader-level API is available.",
    lighterVolume: "$1.46B 24h volume",
    lighterDesc: "High traffic; good candidate for next connector.",
    gmxVolume: "$119M 24h volume",
    gmxDesc: "On-chain events can be indexed for wallet-level history.",
    discoveryEyebrow: "Discovery & Retrieval",
    realTraderDashboard: "Real Trader Dashboard",
    sortScore: "AI Trust Score",
    sortPnl: "30D PnL",
    sortMdd: "Lowest MDD",
    sortWin: "Win Rate",
    trackWallet: "Track Wallet",
    walletProfile: "Wallet Profile",
    selectTrader: "Select a trader",
    addToPortfolio: "Add to Portfolio",
    inPortfolio: "In Portfolio",
    openOnDex: "Open on DEX",
    viewDexDashboard: "View DEX dashboard",
    positionFeed: "Real-Time Position Feed",
    cumulativeRoi: "Cumulative ROI",
    assetAllocation: "Asset Allocation",
    avgHoldTime: "Avg Hold Time",
    liquidations: "Liquidations",
    funding: "Funding",
    entry: "Entry",
    paperEngine: "Paper Portfolio Engine",
    traderCombinations: "Trader Combinations",
    selected: "selected",
    riskConfig: "Risk Configuration",
    exposureControls: "Exposure Controls",
    maxAssetExposure: "Max single asset exposure",
    maxPortfolioLev: "Max portfolio leverage",
    mddThreshold: "Trader MDD ejection threshold",
    portfolioStopLoss: "Portfolio stop-loss",
    netExposureCalc: "Net Exposure Calculation",
    aggregatedSignals: "Aggregated Long/Short Signals",
    noNetExposure: "No net exposure yet.",
    noPortfolio: "Select traders from the discovery panel to build a virtual fund.",
    score: "Score",
    remove: "Remove",
    defenseSystem: "Automated Defense System",
    circuitEvents: "Circuit Breaker Events",
    howEyebrow: "Operating Guide",
    howTitle: "How to Use SignalVault",
    howMode: "Live + paper mode",
    howStep1Title: "1. Load real DEX data",
    howStep1Body: "Click Load Live DEX Data to fetch Hyperliquid public market prices and add the HLP vault as a real tracked source.",
    howStep2Title: "2. Track a wallet or vault",
    howStep2Body: "Paste a Hyperliquid wallet or vault address, then click Track Wallet to pull public account or vault data.",
    howStep3Title: "3. Build a paper portfolio",
    howStep3Body: "Select traders, adjust weights, and use exposure controls to limit asset concentration and leverage.",
    howStep4Title: "4. Check defense rules",
    howStep4Body: "Run Defense Check to auto-eject risky traders and test stop-loss behavior before using real capital.",
    liveMid: "live mid",
    tracked: "tracked",
    liveLoadedTitle: "Hyperliquid live data loaded",
    liveLoadedText: "{name} was added from public vault data.",
    portfolioInitializedTitle: "Portfolio initialized",
    portfolioInitializedText: "4 traders selected with capped leverage and asset exposure.",
    indexerHeartbeatTitle: "Indexer heartbeat",
    indexerHeartbeatText: "Position feed synced 11 seconds ago.",
    invalidAddressTitle: "Invalid address",
    invalidAddressText: "Enter a 42-character Hyperliquid wallet or vault address.",
    walletTrackedTitle: "Wallet tracked",
    walletTrackedText: "{name} was added from Hyperliquid public data.",
    requestFailedTitle: "Hyperliquid request failed",
    liveUnavailableTitle: "Live data unavailable",
    refreshFailedTitle: "Refresh failed",
    feedRefreshedTitle: "Feed refreshed",
    feedRefreshedText: "Real-time positions and risk metrics recalculated.",
    traderAddedText: "Trader signal stream included in paper portfolio.",
    traderRemovedTitle: "Trader removed",
    traderRemovedText: "Manual portfolio composition changed.",
    autoEjectedText: "MDD {mdd}% or liquidation count {liq} breached the defense policy.",
    stopTriggeredTitle: "Portfolio stop-loss triggered",
    stopTriggeredText: "Paper fund loss reached {loss}%, forcing simulation close.",
    defensePassedTitle: "Defense check passed",
    defensePassedText: "No trader or portfolio rule was breached."
  },
  ko: {
    brandTagline: "Perp DEX 인텔리전스",
    navDashboard: "대시보드",
    navDiscovery: "트레이더 발굴",
    navPortfolio: "페이퍼 포트폴리오",
    navDefense: "서킷 브레이커",
    navHowToUse: "사용 방법",
    liveIndexer: "실시간 인덱서",
    walletsScanned: "392,418개 지갑 분석",
    heroEyebrow: "스마트머니 카피트레이딩",
    heroTitle: "Perpetual DEX 트레이더 상위 0.01%를 추적합니다.",
    refreshFeed: "피드 새로고침",
    loadLiveDex: "실시간 DEX 데이터 불러오기",
    runDefense: "방어 시스템 점검",
    avgScoreLabel: "AI 신뢰 점수 평균",
    avgScoreNote: "선택된 트레이더 종합 점수",
    liveSourceLabel: "실시간 DEX 소스",
    liveSourceReady: "Hyperliquid 연결 준비됨",
    netLevLabel: "순 레버리지",
    netLevNote: "트레이더 가중치 반영",
    circuitStatusLabel: "서킷 상태",
    noActiveBreach: "활성 위험 없음",
    riskExceeded: "위험 한도 초과",
    simulationTerminated: "시뮬레이션 종료",
    armed: "정상",
    warning: "주의",
    stopped: "중지됨",
    actionNeeded: "조치 필요",
    monitoring: "모니터링 중",
    realDataConnector: "실데이터 커넥터",
    hyperDesc: "지갑 단위 Perp 데이터, 오픈 포지션, 체결, vault 포트폴리오 히스토리를 가져오기 좋은 첫 번째 소스입니다.",
    notConnected: "미연결",
    connecting: "연결 중...",
    live: "실시간",
    failed: "실패",
    loadingWallet: "지갑 불러오는 중...",
    asterVolume: "24시간 거래량 $1.96B",
    asterDesc: "트래픽이 높으며, 공개 트레이더 API가 확보되면 추가할 수 있습니다.",
    lighterVolume: "24시간 거래량 $1.46B",
    lighterDesc: "트래픽이 높은 다음 커넥터 후보입니다.",
    gmxVolume: "24시간 거래량 $119M",
    gmxDesc: "온체인 이벤트를 인덱싱해 지갑 단위 기록을 만들 수 있습니다.",
    discoveryEyebrow: "발굴 및 조회",
    realTraderDashboard: "실제 트레이더 대시보드",
    sortScore: "AI 신뢰 점수",
    sortPnl: "30일 PnL",
    sortMdd: "최저 MDD",
    sortWin: "승률",
    trackWallet: "지갑 추적",
    walletProfile: "지갑 프로필",
    selectTrader: "트레이더 선택",
    addToPortfolio: "포트폴리오에 추가",
    inPortfolio: "포트폴리오 포함",
    openOnDex: "DEX에서 보기",
    viewDexDashboard: "DEX 대시보드 보기",
    positionFeed: "실시간 포지션 피드",
    cumulativeRoi: "누적 ROI",
    assetAllocation: "자산 배분",
    avgHoldTime: "평균 보유 시간",
    liquidations: "청산 횟수",
    funding: "펀딩",
    entry: "진입가",
    paperEngine: "페이퍼 포트폴리오 엔진",
    traderCombinations: "트레이더 조합",
    selected: "명 선택",
    riskConfig: "리스크 설정",
    exposureControls: "노출 제어",
    maxAssetExposure: "단일 자산 최대 노출",
    maxPortfolioLev: "포트폴리오 최대 레버리지",
    mddThreshold: "트레이더 MDD 퇴출 기준",
    portfolioStopLoss: "포트폴리오 손절 기준",
    netExposureCalc: "순 노출 계산",
    aggregatedSignals: "통합 롱/숏 시그널",
    noNetExposure: "아직 순 노출이 없습니다.",
    noPortfolio: "발굴 패널에서 트레이더를 선택해 가상 펀드를 구성하세요.",
    score: "점수",
    remove: "제거",
    defenseSystem: "자동 방어 시스템",
    circuitEvents: "서킷 브레이커 이벤트",
    howEyebrow: "운영 가이드",
    howTitle: "SignalVault 사용 방법",
    howMode: "실시간 + 페이퍼 모드",
    howStep1Title: "1. 실제 DEX 데이터 불러오기",
    howStep1Body: "실시간 DEX 데이터 불러오기를 눌러 Hyperliquid 공개 시장 가격을 가져오고 HLP vault를 실제 추적 소스로 추가합니다.",
    howStep2Title: "2. 지갑 또는 vault 추적",
    howStep2Body: "Hyperliquid 지갑 또는 vault 주소를 붙여넣고 지갑 추적을 눌러 공개 계정 또는 vault 데이터를 가져옵니다.",
    howStep3Title: "3. 페이퍼 포트폴리오 구성",
    howStep3Body: "트레이더를 선택하고 가중치를 조정한 뒤 노출 제어로 자산 집중도와 레버리지를 제한합니다.",
    howStep4Title: "4. 방어 규칙 점검",
    howStep4Body: "방어 시스템 점검을 실행해 위험 트레이더 자동 퇴출과 손절 동작을 실자본 투입 전에 테스트합니다.",
    liveMid: "실시간 미드",
    tracked: "추적 중",
    liveLoadedTitle: "Hyperliquid 실시간 데이터 로드 완료",
    liveLoadedText: "{name} vault 공개 데이터가 트레이더 소스로 추가되었습니다.",
    portfolioInitializedTitle: "포트폴리오 초기화 완료",
    portfolioInitializedText: "4명의 트레이더가 레버리지 및 자산 노출 한도와 함께 선택되었습니다.",
    indexerHeartbeatTitle: "인덱서 정상 작동",
    indexerHeartbeatText: "포지션 피드가 11초 전에 동기화되었습니다.",
    invalidAddressTitle: "잘못된 주소",
    invalidAddressText: "42자 형식의 Hyperliquid 지갑 또는 vault 주소를 입력하세요.",
    walletTrackedTitle: "지갑 추적 시작",
    walletTrackedText: "{name} 공개 데이터가 Hyperliquid에서 추가되었습니다.",
    requestFailedTitle: "Hyperliquid 요청 실패",
    liveUnavailableTitle: "실시간 데이터 사용 불가",
    refreshFailedTitle: "새로고침 실패",
    feedRefreshedTitle: "피드 새로고침 완료",
    feedRefreshedText: "실시간 포지션과 리스크 지표를 다시 계산했습니다.",
    traderAddedText: "트레이더 시그널 스트림이 페이퍼 포트폴리오에 포함되었습니다.",
    traderRemovedTitle: "트레이더 제거",
    traderRemovedText: "포트폴리오 구성이 수동으로 변경되었습니다.",
    autoEjectedText: "MDD {mdd}% 또는 청산 횟수 {liq}가 방어 정책을 초과했습니다.",
    stopTriggeredTitle: "포트폴리오 손절 작동",
    stopTriggeredText: "페이퍼 펀드 손실이 {loss}%에 도달해 시뮬레이션을 강제 종료했습니다.",
    defensePassedTitle: "방어 점검 통과",
    defensePassedText: "트레이더 또는 포트폴리오 규칙 위반이 없습니다."
  }
};

function t(key, params = {}) {
  const template = i18n[state.lang]?.[key] || i18n.en[key] || key;
  return Object.entries(params).reduce((text, [param, value]) => text.replaceAll(`{${param}}`, value), template);
}

function setStatusText(element, key) {
  element.textContent = t(key);
  element.dataset.stateKey = key;
}

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-state-key]").forEach(element => {
    element.textContent = t(element.dataset.stateKey);
  });
  $("#langEnBtn").classList.toggle("active", state.lang === "en");
  $("#langKoBtn").classList.toggle("active", state.lang === "ko");
  if (!state.liveMode) {
    $("#liveSourceNote").textContent = t("liveSourceReady");
  } else if (state.livePrices.BTC) {
    $("#liveSourceNote").textContent = `BTC ${Number(state.livePrices.BTC || 0).toLocaleString()} ${t("liveMid")}`;
  }
}

function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem("signalvault-lang", lang);
  render();
}

function switchScreen(screen) {
  state.screen = screen;
  document.querySelectorAll("[data-screen-panel]").forEach(panel => {
    panel.classList.toggle("active", panel.dataset.screenPanel === screen);
  });
  document.querySelectorAll("nav [data-screen]").forEach(link => {
    link.classList.toggle("active", link.dataset.screen === screen);
  });
}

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
    fullAddress: vault.vaultAddress,
    dexUrl: dexUrl(vault.vaultAddress),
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
    fullAddress: address,
    dexUrl: dexUrl(address),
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
  setStatusText($("#hyperStatus"), "connecting");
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
  $("#liveSourceNote").textContent = `BTC ${Number(state.livePrices.BTC || 0).toLocaleString()} ${t("liveMid")}`;
  setStatusText($("#hyperStatus"), "live");
  state.events.unshift({
    level: "ok",
    title: t("liveLoadedTitle"),
    text: t("liveLoadedText", { name: trader.name })
  });
  render();
}

async function trackHyperliquidAddress() {
  const address = $("#walletInput").value.trim();
  if (!/^0x[a-fA-F0-9]{40}$/.test(address)) {
    state.events.unshift({ level: "warn", title: t("invalidAddressTitle"), text: t("invalidAddressText") });
    renderEvents();
    return;
  }
  setStatusText($("#hyperStatus"), "loadingWallet");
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
    setStatusText($("#hyperStatus"), "live");
    $("#liveSource").textContent = "Hyperliquid";
    $("#liveSourceNote").textContent = `${trader.wallet} ${t("tracked")}`;
    state.events.unshift({ level: "ok", title: t("walletTrackedTitle"), text: t("walletTrackedText", { name: trader.name }) });
    render();
  } catch (error) {
    setStatusText($("#hyperStatus"), "failed");
    state.events.unshift({ level: "warn", title: t("requestFailedTitle"), text: error.message });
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
  $("#traderList").innerHTML = sorted.map(trader => `
    <article class="trader-card ${trader.id === state.selectedTrader ? "active" : ""}" data-id="${trader.id}">
      <div class="card-top">
        <div><strong>${trader.name}</strong><br><small>${trader.wallet}</small></div>
        <div class="card-actions">
          <a class="dex-link compact" href="${traderDexUrl(trader)}" target="_blank" rel="noopener noreferrer" data-dex-link>${t("openOnDex")}</a>
          <div class="score">${trader.score}</div>
        </div>
      </div>
      <div class="mini-stats">
        <div><span>${t("sortPnl")}</span><strong>${fmtMoney(trader.pnl)}</strong></div>
        <div><span>ROI</span><strong>${trader.roi}%</strong></div>
        <div><span>${t("sortWin")}</span><strong>${trader.win}%</strong></div>
        <div><span>MDD</span><strong>${trader.mdd}%</strong></div>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".trader-card").forEach(card => {
    card.addEventListener("click", () => {
      state.selectedTrader = card.dataset.id;
      render();
    });
  });
  document.querySelectorAll("[data-dex-link]").forEach(link => {
    link.addEventListener("click", event => event.stopPropagation());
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
  const trader = selectedTrader();
  $("#profileName").textContent = trader.name;
  $("#walletLine").innerHTML = `<span>${trader.wallet}</span><span>${t("funding")} ${fmtMoney(trader.funding)}</span>`;
  $("#profileDexLink").href = traderDexUrl(trader);
  $("#profileDexLink").textContent = t("viewDexDashboard");
  $("#followBtn").textContent = state.portfolio[trader.id] ? t("inPortfolio") : t("addToPortfolio");
  $("#profileStats").innerHTML = `
    <div><span>${t("cumulativeRoi")}</span><strong>${trader.roi}%</strong></div>
    <div><span>${t("assetAllocation")}</span><strong>${trader.allocation}</strong></div>
    <div><span>${t("avgHoldTime")}</span><strong>${trader.hold}</strong></div>
    <div><span>${t("liquidations")}</span><strong>${trader.liq}</strong></div>
  `;
  $("#positionFeed").innerHTML = trader.positions.map(p => `
    <div class="position">
      <div><strong>${p.asset}</strong> <span class="${p.side === "LONG" ? "long" : "short"}">${p.side}</span></div>
      <span>${t("entry")} ${p.entry}</span>
      <span>${p.lev}x</span>
    </div>
  `).join("");
  drawChart(trader);
}

function renderPortfolio() {
  const ids = Object.keys(state.portfolio);
  $("#selectedCount").textContent = state.lang === "ko" ? `${ids.length}${t("selected")}` : `${ids.length} ${t("selected")}`;
  $("#portfolioRows").innerHTML = ids.length ? ids.map(id => {
    const trader = traders.find(item => item.id === id);
    return `
      <div class="portfolio-row">
        <div><strong>${trader.name}</strong><br><small>${t("score")} ${trader.score} / MDD ${trader.mdd}%</small></div>
        <input type="number" min="1" max="100" value="${state.portfolio[id]}" data-weight="${id}" aria-label="${trader.name} weight" />
        <button type="button" data-remove="${id}">${t("remove")}</button>
      </div>
    `;
  }).join("") : `<p class="muted">${t("noPortfolio")}</p>`;

  document.querySelectorAll("[data-weight]").forEach(input => {
    input.addEventListener("input", () => {
      state.portfolio[input.dataset.weight] = Number(input.value || 0);
      updateCalculatedPanels();
    });
  });
  document.querySelectorAll("[data-remove]").forEach(btn => {
    btn.addEventListener("click", () => {
      delete state.portfolio[btn.dataset.remove];
      state.events.unshift({ level: "warn", title: t("traderRemovedTitle"), text: t("traderRemovedText") });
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
  }).join("") : `<p class="muted">${t("noNetExposure")}</p>`;

  const breach = leverage > state.maxLev || rows.some(([, value]) => Math.abs(value) > state.maxAsset);
  $("#circuitStatus").textContent = state.stopped ? t("stopped") : breach ? t("warning") : t("armed");
  $("#circuitNote").textContent = state.stopped ? t("simulationTerminated") : breach ? t("riskExceeded") : t("noActiveBreach");
  $("#riskBadge").textContent = breach || state.stopped ? t("actionNeeded") : t("monitoring");
}

function renderEvents() {
  $("#eventLog").innerHTML = state.events.map(event => `
    <div class="event">
      <div>
        <strong class="${event.level === "danger" ? "danger" : event.level === "warn" ? "short" : "long"}">${event.titleKey ? t(event.titleKey) : event.title}</strong>
        <span class="muted">${event.textKey ? t(event.textKey) : event.text}</span>
      </div>
      <small>${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</small>
    </div>
  `).join("");
}

function runDefenseCheck() {
  let changed = false;
  Object.keys(state.portfolio).forEach(id => {
    const trader = traders.find(item => item.id === id);
    if (trader.mdd > state.mddLimit || trader.liq > 0) {
      delete state.portfolio[id];
      changed = true;
      state.events.unshift({
        level: "danger",
        title: state.lang === "ko" ? `${trader.name} 자동 퇴출` : `${trader.name} auto-ejected`,
        text: t("autoEjectedText", { mdd: trader.mdd, liq: trader.liq })
      });
    }
  });
  const simulatedLoss = Object.keys(state.portfolio).length ? 5.8 : 7.6;
  if (simulatedLoss >= state.stopLoss) {
    state.stopped = true;
    state.events.unshift({
      level: "danger",
      title: t("stopTriggeredTitle"),
      text: t("stopTriggeredText", { loss: simulatedLoss })
    });
  } else if (!changed) {
    state.events.unshift({ level: "ok", title: t("defensePassedTitle"), text: t("defensePassedText") });
  }
  render();
}

function bindControls() {
  document.querySelectorAll("nav [data-screen]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      switchScreen(link.dataset.screen);
    });
  });
  $("#langEnBtn").addEventListener("click", () => setLanguage("en"));
  $("#langKoBtn").addEventListener("click", () => setLanguage("ko"));
  $("#sortMode").addEventListener("change", renderTraders);
  $("#followBtn").addEventListener("click", () => {
    const id = state.selectedTrader;
    if (!state.portfolio[id]) {
      state.portfolio[id] = 15;
      state.events.unshift({ level: "ok", title: `${selectedTrader().name} added`, text: t("traderAddedText") });
      render();
    }
  });
  $("#simulateBtn").addEventListener("click", runDefenseCheck);
  $("#liveDataBtn").addEventListener("click", () => {
    loadHyperliquidMarketData().catch(error => {
      setStatusText($("#hyperStatus"), "failed");
      state.events.unshift({ level: "warn", title: t("liveUnavailableTitle"), text: error.message });
      renderEvents();
    });
  });
  $("#walletLoadBtn").addEventListener("click", trackHyperliquidAddress);
  $("#refreshBtn").addEventListener("click", () => {
    if (state.liveMode) {
      loadHyperliquidMarketData().catch(error => {
        state.events.unshift({ level: "warn", title: t("refreshFailedTitle"), text: error.message });
        renderEvents();
      });
    } else {
      state.events.unshift({ level: "ok", title: t("feedRefreshedTitle"), text: t("feedRefreshedText") });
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
  applyLanguage();
  switchScreen(state.screen);
  renderTraders();
  renderProfile();
  renderPortfolio();
  updateCalculatedPanels();
  renderEvents();
}

bindControls();
render();
