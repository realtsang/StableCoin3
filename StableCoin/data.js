/**
 * StableCoin Tracker - Shared Data
 * Policy status: enacted | pilot_sandbox | in_development | restricted | no_stance | banned
 * (PDF: Framework Enacted, Pilot/Sandbox, Framework in Development, Restricted/Limited, No Clear Stance, Banned)
 */

const POLICY_STATUS = {
    enacted: { label: 'Framework Enacted', color: '#22c55e' },
    pilot_sandbox: { label: 'Pilot / Sandbox', color: '#06b6d4' },
    in_development: { label: 'Framework in Development', color: '#eab308' },
    restricted: { label: 'Restricted or Limited', color: '#f97316' },
    no_stance: { label: 'No Clear Stance', color: '#9ca3af' },
    banned: { label: 'Banned', color: '#ef4444' }
};

const RCG_REGIONS = ['Americas', 'Asia', 'CIS', 'Europe', 'MENA', 'Sub-Saharan Africa'];

const STABLECOIN_TYPES = ['Fiat-pegged', 'Asset-backed', 'Algorithmic'];

// Country policy data with full details
const COUNTRY_DATA = {
    US: { name: 'United States', region: 'Americas', status: 'in_development', agency: 'SEC, CFTC, State Regulators', 
        fiatPegged: true, assetBacked: true, algorithmic: false, effectiveYear: 2024,
        capitalReq: 'Varies by state', reserveReq: '1:1 required for some', segregation: 'Required', audit: 'Periodic required',
        useScenarios: 'Payments, remittance', interestYield: 'Restricted', centralBank: 'https://www.federalreserve.gov/' },
    GB: { name: 'United Kingdom', region: 'Europe', status: 'enacted', agency: 'Financial Conduct Authority',
        fiatPegged: true, assetBacked: true, algorithmic: false, effectiveYear: 2025,
        capitalReq: 'FCA capital requirements', reserveReq: '1:1 for fiat-referenced', segregation: 'Required', audit: 'Annual',
        useScenarios: 'Payments, e-money', interestYield: 'Allowed under conditions', centralBank: 'https://www.bankofengland.co.uk/' },
    CA: { name: 'Canada', region: 'Americas', status: 'in_development', agency: 'Bank of Canada, OSFI',
        fiatPegged: true, assetBacked: true, algorithmic: false, effectiveYear: 2025,
        capitalReq: 'Under development', reserveReq: '1:1 proposed', segregation: 'Proposed', audit: 'Proposed',
        useScenarios: 'Payments', interestYield: 'TBD', centralBank: 'https://www.bankofcanada.ca/' },
    DE: { name: 'Germany', region: 'Europe', status: 'enacted', agency: 'BaFin',
        fiatPegged: true, assetBacked: true, algorithmic: false, effectiveYear: 2024,
        capitalReq: 'MiCA compliant', reserveReq: '1:1 for e-money tokens', segregation: 'Required', audit: 'Annual',
        useScenarios: 'Payments, investment', interestYield: 'Restricted', centralBank: 'https://www.bundesbank.de/' },
    JP: { name: 'Japan', region: 'Asia', status: 'enacted', agency: 'JFSA',
        fiatPegged: true, assetBacked: true, algorithmic: false, effectiveYear: 2023,
        capitalReq: 'FSA requirements', reserveReq: '1:1 required', segregation: 'Required', audit: 'Required',
        useScenarios: 'Payments', interestYield: 'Restricted', centralBank: 'https://www.boj.or.jp/' },
    CN: { name: 'China', region: 'Asia', status: 'banned', agency: 'PBOC',
        fiatPegged: false, assetBacked: false, algorithmic: false, effectiveYear: 2021,
        capitalReq: 'N/A', reserveReq: 'N/A', segregation: 'N/A', audit: 'N/A',
        useScenarios: 'Banned', interestYield: 'N/A', centralBank: 'https://www.pbc.gov.cn/' },
    HK: { name: 'Hong Kong', region: 'Asia', status: 'enacted', agency: 'HKMA',
        fiatPegged: true, assetBacked: true, algorithmic: false, effectiveYear: 2024,
        capitalReq: 'Licensing framework', reserveReq: '1:1 required', segregation: 'Required', audit: 'Required',
        useScenarios: 'Payments', interestYield: 'Restricted', centralBank: 'https://www.hkma.gov.hk/' },
    SG: { name: 'Singapore', region: 'Asia', status: 'enacted', agency: 'MAS',
        fiatPegged: true, assetBacked: true, algorithmic: true, effectiveYear: 2023,
        capitalReq: 'MAS DPT framework', reserveReq: '1:1 for stablecoins', segregation: 'Required', audit: 'Required',
        useScenarios: 'Payments, investment', interestYield: 'Allowed', centralBank: 'https://www.mas.gov.sg/' },
    AU: { name: 'Australia', region: 'Asia', status: 'enacted', agency: 'ASIC, RBA',
        fiatPegged: true, assetBacked: true, algorithmic: false, effectiveYear: 2024,
        capitalReq: 'AFSL requirements', reserveReq: '1:1 for fiat-backed', segregation: 'Required', audit: 'Required',
        useScenarios: 'Payments', interestYield: 'Restricted', centralBank: 'https://www.rba.gov.au/' },
    EU: { name: 'European Union', region: 'Europe', status: 'enacted', agency: 'ESMA, National CBs',
        fiatPegged: true, assetBacked: true, algorithmic: false, effectiveYear: 2024,
        capitalReq: 'MiCA requirements', reserveReq: '1:1 for e-money', segregation: 'Required', audit: 'Annual',
        useScenarios: 'Payments, e-money', interestYield: 'Restricted', centralBank: 'https://www.ecb.europa.eu/' },
    EC: { name: 'Ecuador', region: 'Americas', status: 'banned', agency: 'Central Bank of Ecuador',
        fiatPegged: false, assetBacked: false, algorithmic: false, effectiveYear: 2022,
        capitalReq: 'N/A', reserveReq: 'N/A', segregation: 'N/A', audit: 'N/A',
        useScenarios: 'Banned', interestYield: 'N/A', centralBank: 'https://www.bce.fin.ec/' },
    NG: { name: 'Nigeria', region: 'Sub-Saharan Africa', status: 'enacted', agency: 'CBN',
        fiatPegged: true, assetBacked: false, algorithmic: false, effectiveYear: 2023,
        capitalReq: 'CBN requirements', reserveReq: '1:1 required', segregation: 'Required', audit: 'Required',
        useScenarios: 'Payments', interestYield: 'Restricted', centralBank: 'https://www.cbn.gov.ng/' },
    BD: { name: 'Bangladesh', region: 'Asia', status: 'banned', agency: 'Bangladesh Bank',
        fiatPegged: false, assetBacked: false, algorithmic: false, effectiveYear: 2022,
        capitalReq: 'N/A', reserveReq: 'N/A', segregation: 'N/A', audit: 'N/A',
        useScenarios: 'Banned', interestYield: 'N/A', centralBank: 'https://www.bb.org.bd/' },
    PK: { name: 'Pakistan', region: 'Asia', status: 'banned', agency: 'State Bank of Pakistan',
        fiatPegged: false, assetBacked: false, algorithmic: false, effectiveYear: 2022,
        capitalReq: 'N/A', reserveReq: 'N/A', segregation: 'N/A', audit: 'N/A',
        useScenarios: 'Banned', interestYield: 'N/A', centralBank: 'https://www.sbp.org.pk/' }
};

// Country names for display (72 countries)
const COUNTRY_NAMES = {
    US: 'United States', GB: 'United Kingdom', CA: 'Canada', DE: 'Germany', FR: 'France', JP: 'Japan',
    CN: 'China', AU: 'Australia', BR: 'Brazil', IN: 'India', KR: 'South Korea', SG: 'Singapore',
    HK: 'Hong Kong', NL: 'Netherlands', CH: 'Switzerland', ES: 'Spain', IT: 'Italy', RU: 'Russia',
    ZA: 'South Africa', NG: 'Nigeria', KE: 'Kenya', AE: 'UAE', SA: 'Saudi Arabia', TR: 'Turkey',
    MX: 'Mexico', AR: 'Argentina', PL: 'Poland', SE: 'Sweden', NO: 'Norway', DK: 'Denmark',
    FI: 'Finland', BE: 'Belgium', AT: 'Austria', PT: 'Portugal', IE: 'Ireland', NZ: 'New Zealand',
    TH: 'Thailand', MY: 'Malaysia', ID: 'Indonesia', PH: 'Philippines', VN: 'Vietnam', KZ: 'Kazakhstan',
    UA: 'Ukraine', EG: 'Egypt', QA: 'Qatar', BH: 'Bahrain', OM: 'Oman', KW: 'Kuwait', MA: 'Morocco',
    TN: 'Tunisia', GH: 'Ghana', TZ: 'Tanzania', UG: 'Uganda', CL: 'Chile', CO: 'Colombia', PE: 'Peru',
    JM: 'Jamaica', TT: 'Trinidad and Tobago', UY: 'Uruguay', PY: 'Paraguay', BO: 'Bolivia',
    EC: 'Ecuador', BD: 'Bangladesh', PK: 'Pakistan', IL: 'Israel', CZ: 'Czech Republic', RO: 'Romania',
    HU: 'Hungary', GR: 'Greece', LU: 'Luxembourg', SK: 'Slovakia', BG: 'Bulgaria', HR: 'Croatia',
    LT: 'Lithuania', LV: 'Latvia', EE: 'Estonia', SI: 'Slovenia', CY: 'Cyprus', MT: 'Malta',
    IS: 'Iceland', CR: 'Costa Rica', PA: 'Panama', DO: 'Dominican Republic', GT: 'Guatemala',
    HN: 'Honduras', SV: 'El Salvador', NI: 'Nicaragua', BZ: 'Belize', BS: 'Bahamas', BB: 'Barbados',
    CU: 'Cuba', LY: 'Libya', SD: 'Sudan', ET: 'Ethiopia', ZW: 'Zimbabwe', MZ: 'Mozambique',
    BW: 'Botswana', NA: 'Namibia', MU: 'Mauritius', MM: 'Myanmar', KH: 'Cambodia', LA: 'Laos',
    BN: 'Brunei', JO: 'Jordan', LB: 'Lebanon', SY: 'Syria', IQ: 'Iraq', IR: 'Iran',
    AZ: 'Azerbaijan', GE: 'Georgia', AM: 'Armenia', BY: 'Belarus', MD: 'Moldova', AL: 'Albania',
    MK: 'North Macedonia', RS: 'Serbia', BA: 'Bosnia and Herzegovina', ME: 'Montenegro', XK: 'Kosovo'
};

// Simplified map data (ISO -> status) — 72 countries (Stablecoins Tracker Standard)
const COUNTRY_POLICY_MAP = {
    US: 'in_development', GB: 'enacted', CA: 'in_development', DE: 'enacted', FR: 'enacted', EU: 'enacted',
    JP: 'enacted', CN: 'banned', AU: 'enacted', BR: 'enacted', IN: 'in_development',
    KR: 'enacted', SG: 'enacted', HK: 'enacted', NL: 'enacted', CH: 'enacted',
    ES: 'enacted', IT: 'enacted', RU: 'restricted', ZA: 'enacted', NG: 'enacted',
    KE: 'in_development', AE: 'enacted', SA: 'enacted', TR: 'enacted', MX: 'in_development',
    AR: 'in_development', PL: 'enacted', SE: 'enacted', NO: 'enacted', DK: 'enacted',
    FI: 'enacted', BE: 'enacted', AT: 'enacted', PT: 'enacted', IE: 'enacted',
    NZ: 'enacted', TH: 'enacted', MY: 'enacted', ID: 'in_development', PH: 'in_development',
    VN: 'restricted', KZ: 'restricted', UA: 'in_development', EG: 'restricted',
    QA: 'enacted', BH: 'enacted', OM: 'enacted', KW: 'enacted', MA: 'restricted',
    TN: 'restricted', GH: 'in_development', TZ: 'restricted', UG: 'restricted',
    CL: 'enacted', CO: 'enacted', PE: 'enacted', JM: 'enacted', TT: 'enacted',
    UY: 'enacted', PY: 'restricted', BO: 'restricted', EC: 'banned', BD: 'banned', PK: 'banned',
    /* Additional countries to reach 72 */
    IL: 'enacted', CZ: 'enacted', RO: 'enacted', HU: 'enacted', GR: 'enacted',
    LU: 'enacted', SK: 'enacted', BG: 'in_development', HR: 'enacted', LT: 'enacted',
    LV: 'enacted', EE: 'enacted', SI: 'enacted', CY: 'enacted', MT: 'enacted',
    IS: 'enacted', CR: 'in_development', PA: 'in_development', DO: 'restricted',
    GT: 'restricted', HN: 'restricted', SV: 'restricted', NI: 'restricted',
    BZ: 'no_stance', BS: 'pilot_sandbox', BB: 'pilot_sandbox', CU: 'banned',
    LY: 'no_stance', SD: 'restricted', ET: 'restricted', ZW: 'restricted',
    MZ: 'restricted', BW: 'in_development', NA: 'in_development', MU: 'enacted',
    MM: 'banned', KH: 'restricted', LA: 'restricted', BN: 'in_development',
    JO: 'restricted', LB: 'restricted', SY: 'banned', IQ: 'restricted', IR: 'banned',
    AZ: 'restricted', GE: 'in_development', AM: 'restricted', BY: 'restricted',
    MD: 'in_development', AL: 'in_development', MK: 'in_development', RS: 'in_development',
    BA: 'restricted', ME: 'in_development', XK: 'no_stance'
};

// Stablecoin logos (trademark icons) — use CoinGecko/placeholder
const STABLECOIN_LOGOS = {
    USDT: 'https://assets.coingecko.com/coins/images/325/small/Tether.png',
    USDC: 'https://assets.coingecko.com/coins/images/6319/small/USD_Coin_icon.png',
    DAI: 'https://assets.coingecko.com/coins/images/9956/small/Badge_Dai.png',
    EURAU: 'https://assets.coingecko.com/coins/images/36213/small/eurau.jpg',
    EUROe: 'https://assets.coingecko.com/coins/images/30021/small/euroe.png',
    eUSD: 'https://assets.coingecko.com/coins/images/35456/small/eusd_logo.png',
    CZKI: 'https://assets.coingecko.com/coins/images/325/small/Tether.png',
    BUSD: 'https://assets.coingecko.com/coins/images/9576/small/BUSD.png',
    TUSD: 'https://assets.coingecko.com/coins/images/3449/small/tusd.png',
    USDP: 'https://assets.coingecko.com/coins/images/13243/small/USDP.png',
    GUSD: 'https://assets.coingecko.com/coins/images/5992/small/gemini-dollar-gusd.png',
    FRAX: 'https://assets.coingecko.com/coins/images/13422/small/FRAX_icon.png',
    LUSD: 'https://assets.coingecko.com/coins/images/14666/small/Group_3.png',
    default: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"%3E%3Ccircle fill="%230891b2" cx="16" cy="16" r="14"/%3E%3Ctext x="16" y="21" text-anchor="middle" fill="white" font-size="14" font-family="sans-serif"%3E?%3C/text%3E%3C/svg%3E'
};

// Per-country stablecoin issuers from EU sheets in XLSX (other regions pending)
const COUNTRY_STABLECOIN_ISSUERS = {
    EU: [
        { name: 'EURAU', trademark: 'AllUnity GmbH' },
        { name: 'EUROe', trademark: 'Paxos Issuance Europe Oy' },
        { name: 'eUSD', trademark: 'Paxos Issuance Europe Oy' },
        { name: 'CZKI', trademark: 'Payment Corporation SE' }
    ],
    DE: [{ name: 'EURAU', trademark: 'AllUnity GmbH' }],
    FI: [
        { name: 'EUROe', trademark: 'Paxos Issuance Europe Oy' },
        { name: 'eUSD', trademark: 'Paxos Issuance Europe Oy' }
    ],
    CZ: [{ name: 'CZKI', trademark: 'Payment Corporation SE' }],
    DK: [{ name: 'EUROe', trademark: 'Eurodollar ApS' }]
};

// Per-country service providers from EU sheet (other regions pending)
const COUNTRY_SERVICE_PROVIDERS = {
    EU: ['Bybit', 'Bitpanda', 'Revolut', 'BitGo Europe', 'Trade Republic', 'Boerse Stuttgart Digital'],
    AT: ['Bybit', 'Bitpanda', 'Cryptonow', 'AMINA EU', '21bitcoin', 'KuCoin EU'],
    CY: ['eToro', 'Revolut', 'Tradu', 'Collect & Exchange CY'],
    DE: ['BitGo Europe', 'Trade Republic', 'Boerse Stuttgart Digital', 'Crypto Finance Deutschland', 'Commerzbank'],
    BG: ['Alaric Securities']
};

// Policy timeline sample data
const POLICY_TIMELINES = {
    US: [{ year: 2019, event: 'Initial regulatory discussions' }, { year: 2022, event: 'STABLE Act proposed' }, { year: 2024, event: 'State-level frameworks emerging' }],
    GB: [{ year: 2020, event: 'Cryptoasset taskforce' }, { year: 2023, event: 'FCA regulatory proposals' }, { year: 2025, event: 'Fiat-referenced stablecoin regime' }],
    SG: [{ year: 2019, event: 'Payment Services Act' }, { year: 2022, event: 'DPT framework consultation' }, { year: 2023, event: 'Stablecoin regulatory framework' }]
};

// Historical policy data for timeline (year -> { ISO: status }). Used when available; else derived from effectiveYear.
const HISTORICAL_POLICY_DATA = {
    2018: { US: 'no_stance', GB: 'no_stance', JP: 'restricted', SG: 'no_stance', CN: 'restricted', AU: 'no_stance', DE: 'no_stance', FR: 'no_stance', CA: 'no_stance', HK: 'no_stance' },
    2019: { US: 'no_stance', GB: 'no_stance', JP: 'restricted', SG: 'no_stance', CN: 'restricted', AU: 'no_stance', DE: 'no_stance', FR: 'no_stance', CA: 'in_development', HK: 'no_stance' },
    2020: { US: 'in_development', GB: 'in_development', JP: 'restricted', SG: 'in_development', CN: 'restricted', AU: 'no_stance', DE: 'in_development', FR: 'in_development', CA: 'in_development', HK: 'in_development' },
    2021: { US: 'in_development', GB: 'in_development', JP: 'in_development', SG: 'in_development', CN: 'banned', AU: 'no_stance', DE: 'in_development', FR: 'in_development', CA: 'in_development', HK: 'in_development' },
    2022: { US: 'in_development', GB: 'in_development', JP: 'enacted', SG: 'in_development', CN: 'banned', AU: 'in_development', DE: 'in_development', FR: 'in_development', CA: 'in_development', HK: 'in_development', EC: 'banned', BD: 'banned', PK: 'banned' },
    2023: { US: 'in_development', GB: 'in_development', JP: 'enacted', SG: 'enacted', CN: 'banned', AU: 'in_development', DE: 'in_development', FR: 'enacted', CA: 'in_development', HK: 'in_development', NG: 'enacted' },
    2024: { US: 'in_development', GB: 'in_development', JP: 'enacted', SG: 'enacted', CN: 'banned', AU: 'enacted', DE: 'enacted', FR: 'enacted', CA: 'in_development', HK: 'enacted', EU: 'enacted' },
    2025: { US: 'in_development', GB: 'enacted', JP: 'enacted', SG: 'enacted', CN: 'banned', AU: 'enacted', DE: 'enacted', FR: 'enacted', CA: 'in_development', HK: 'enacted', EU: 'enacted' }
};

// Stablecoins list for Stablecoins page: issued/approved by country, with supply, blockchain, mechanism, website, on-chain
const STABLECOINS_LIST = [
    { symbol: 'USDT', name: 'Tether', country: 'US', supplyBillion: 120, blockchain: 'Ethereum, Tron, Solana, Avalanche', mechanism: 'Fiat-pegged', website: 'https://tether.to', onChainExample: '0xdac17f958d2ee523a2206206994597c13d831ec7' },
    { symbol: 'USDC', name: 'USD Coin', country: 'US', supplyBillion: 28, blockchain: 'Ethereum, Solana, Avalanche, Polygon', mechanism: 'Fiat-pegged', website: 'https://www.circle.com/en/usdc', onChainExample: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48' },
    { symbol: 'DAI', name: 'Dai', country: '—', supplyBillion: 5.2, blockchain: 'Ethereum', mechanism: 'Asset-backed', website: 'https://makerdao.com', onChainExample: '0x6b175474e89094c44da98b954eedeac495271d0f' },
    { symbol: 'BUSD', name: 'Binance USD', country: 'US', supplyBillion: 0.8, blockchain: 'Ethereum, BNB Chain', mechanism: 'Fiat-pegged', website: 'https://www.paxos.com/busd/', onChainExample: '0x4fabb145d64652a948d72533023f6e7a623c7c53' },
    { symbol: 'TUSD', name: 'TrueUSD', country: 'US', supplyBillion: 1.5, blockchain: 'Ethereum, Tron', mechanism: 'Fiat-pegged', website: 'https://www.trueusd.com', onChainExample: '0x0000000000085d4780b73119b644ae5ecd22b376' },
    { symbol: 'FRAX', name: 'Frax', country: 'US', supplyBillion: 1.0, blockchain: 'Ethereum', mechanism: 'Algorithmic', website: 'https://frax.finance', onChainExample: '0x853d955acef822db058eb8505911ed77f175b99e' },
    { symbol: 'USDP', name: 'Pax Dollar', country: 'US', supplyBillion: 0.4, blockchain: 'Ethereum', mechanism: 'Fiat-pegged', website: 'https://paxos.com/usdp', onChainExample: '0x8e870d67f660d95d5be530380d0ec0bd388289e1' },
    { symbol: 'GUSD', name: 'Gemini Dollar', country: 'US', supplyBillion: 0.3, blockchain: 'Ethereum', mechanism: 'Fiat-pegged', website: 'https://www.gemini.com/dollar', onChainExample: '0x056fd409e1d7a124bd7017459dfea2f387b6d5cd' },
    { symbol: 'EURAU', name: 'EURAU', country: 'DE', supplyBillion: 0.05, blockchain: 'Ethereum', mechanism: 'Fiat-pegged', website: 'https://allunity.com', onChainExample: null },
    { symbol: 'EUROe', name: 'EUROe', country: 'FI', supplyBillion: 0.02, blockchain: 'Ethereum', mechanism: 'Fiat-pegged', website: 'https://euroe.com', onChainExample: null },
    { symbol: 'eUSD', name: 'Electronic USD', country: 'EU', supplyBillion: 0.01, blockchain: 'Ethereum', mechanism: 'Fiat-pegged', website: 'https://paxos.com', onChainExample: null },
    { symbol: 'CZKI', name: 'CZKI', country: 'CZ', supplyBillion: 0.01, blockchain: 'Ethereum', mechanism: 'Fiat-pegged', website: 'https://paymentcorp.eu', onChainExample: null }
];

// Transactions: trading volume and international flow (sample)
// Monthly stablecoin transaction volume (USD Billions) — adjusted & unadjusted
// Approximated from public Allium / The Block data (illustrative sample)
const TRANSACTIONS_MONTHLY = [
    { month:'2019-01', adj:4,   unadj:6   },
    { month:'2019-02', adj:4,   unadj:6   },
    { month:'2019-03', adj:5,   unadj:7   },
    { month:'2019-04', adj:5,   unadj:7   },
    { month:'2019-05', adj:9,   unadj:13  },
    { month:'2019-06', adj:14,  unadj:19  },
    { month:'2019-07', adj:16,  unadj:22  },
    { month:'2019-08', adj:18,  unadj:25  },
    { month:'2019-09', adj:20,  unadj:27  },
    { month:'2019-10', adj:22,  unadj:30  },
    { month:'2019-11', adj:26,  unadj:35  },
    { month:'2019-12', adj:32,  unadj:43  },
    { month:'2020-01', adj:42,  unadj:56  },
    { month:'2020-02', adj:52,  unadj:70  },
    { month:'2020-03', adj:68,  unadj:90  },
    { month:'2020-04', adj:80,  unadj:106 },
    { month:'2020-05', adj:95,  unadj:126 },
    { month:'2020-06', adj:112, unadj:148 },
    { month:'2020-07', adj:155, unadj:205 },
    { month:'2020-08', adj:195, unadj:258 },
    { month:'2020-09', adj:240, unadj:318 },
    { month:'2020-10', adj:290, unadj:384 },
    { month:'2020-11', adj:315, unadj:417 },
    { month:'2020-12', adj:372, unadj:492 },
    { month:'2021-01', adj:355, unadj:470 },
    { month:'2021-02', adj:375, unadj:496 },
    { month:'2021-03', adj:400, unadj:529 },
    { month:'2021-04', adj:410, unadj:542 },
    { month:'2021-05', adj:385, unadj:509 },
    { month:'2021-06', adj:268, unadj:354 },
    { month:'2021-07', adj:220, unadj:291 },
    { month:'2021-08', adj:258, unadj:341 },
    { month:'2021-09', adj:295, unadj:390 },
    { month:'2021-10', adj:348, unadj:460 },
    { month:'2021-11', adj:302, unadj:399 },
    { month:'2021-12', adj:278, unadj:367 },
    { month:'2022-01', adj:318, unadj:421 },
    { month:'2022-02', adj:375, unadj:496 },
    { month:'2022-03', adj:398, unadj:526 },
    { month:'2022-04', adj:408, unadj:540 },
    { month:'2022-05', adj:348, unadj:460 },
    { month:'2022-06', adj:278, unadj:368 },
    { month:'2022-07', adj:248, unadj:328 },
    { month:'2022-08', adj:258, unadj:341 },
    { month:'2022-09', adj:275, unadj:364 },
    { month:'2022-10', adj:295, unadj:390 },
    { month:'2022-11', adj:285, unadj:377 },
    { month:'2022-12', adj:258, unadj:341 },
    { month:'2023-01', adj:275, unadj:364 },
    { month:'2023-02', adj:305, unadj:403 },
    { month:'2023-03', adj:318, unadj:421 },
    { month:'2023-04', adj:328, unadj:434 },
    { month:'2023-05', adj:298, unadj:394 },
    { month:'2023-06', adj:288, unadj:381 },
    { month:'2023-07', adj:278, unadj:368 },
    { month:'2023-08', adj:288, unadj:381 },
    { month:'2023-09', adj:302, unadj:399 },
    { month:'2023-10', adj:308, unadj:407 },
    { month:'2023-11', adj:288, unadj:381 },
    { month:'2023-12', adj:278, unadj:368 },
    { month:'2024-01', adj:345, unadj:456 },
    { month:'2024-02', adj:375, unadj:496 },
    { month:'2024-03', adj:418, unadj:553 },
    { month:'2024-04', adj:428, unadj:566 },
    { month:'2024-05', adj:498, unadj:659 },
    { month:'2024-06', adj:518, unadj:685 },
    { month:'2024-07', adj:615, unadj:813 },
    { month:'2024-08', adj:635, unadj:840 },
    { month:'2024-09', adj:678, unadj:897 },
    { month:'2024-10', adj:708, unadj:936 },
    { month:'2024-11', adj:778, unadj:1029},
    { month:'2024-12', adj:798, unadj:1056},
    { month:'2025-01', adj:748, unadj:990 },
    { month:'2025-02', adj:798, unadj:1056},
    { month:'2025-03', adj:818, unadj:1082},
    { month:'2025-04', adj:858, unadj:1135},
    { month:'2025-05', adj:898, unadj:1188},
    { month:'2025-06', adj:918, unadj:1215}
];

// Regional chord diagram data — matrix[i][j] = flow FROM region i TO region j (USD Billions)
// Regions: 0=North America, 1=Africa & Middle East, 2=Asia and Pacific, 3=Europe, 4=Latin America & Caribbean
const REGIONAL_FLOW_DATA = {
    regions: ['North America', 'Africa &\nMiddle East', 'Asia and\nPacific', 'Europe', 'Latin America &\nCaribbean'],
    colors:  ['#f97316', '#dc2626', '#3b82f6', '#16a34a', '#9333ea'],
    matrix: [
      //  NA      AME     AP      EU      LAC
        [19.83,   8.50,  22.00,  16.00,   9.00],   // North America
        [14.00,  11.20,  10.00,   8.00,   4.50],   // Africa & Middle East
        [26.00,  12.00,  33.81,  30.00,   8.00],   // Asia and Pacific
        [13.00,   8.00,  14.00,  13.35,   6.00],   // Europe
        [ 9.50,   4.50,   6.50,  11.00,   4.89]    // Latin America & Caribbean
    ]
};

// Adoption: financial institutions (storage, exchange, payment, trading) by country/type
const ADOPTION_DATA = [
    { country: 'US', institution: 'JPMorgan Chase', type: 'Bank', storage: true, exchange: true, payment: false, trading: true },
    { country: 'US', institution: 'Bank of America', type: 'Bank', storage: true, exchange: false, payment: false, trading: false },
    { country: 'US', institution: 'PayPal', type: 'Payment', storage: true, exchange: true, payment: true, trading: true },
    { country: 'GB', institution: 'Revolut', type: 'Fintech', storage: true, exchange: true, payment: true, trading: true },
    { country: 'GB', institution: 'FCA-regulated exchanges', type: 'Broker', storage: true, exchange: true, payment: false, trading: true },
    { country: 'EU', institution: 'Revolut', type: 'Fintech', storage: true, exchange: true, payment: true, trading: true },
    { country: 'EU', institution: 'Bitpanda', type: 'Fintech', storage: true, exchange: true, payment: false, trading: true },
    { country: 'DE', institution: 'Commerzbank', type: 'Bank', storage: true, exchange: false, payment: false, trading: false },
    { country: 'SG', institution: 'DBS Bank', type: 'Bank', storage: true, exchange: true, payment: true, trading: true },
    { country: 'HK', institution: 'HashKey', type: 'Exchange', storage: true, exchange: true, payment: false, trading: true },
    { country: 'AU', institution: 'ANZ', type: 'Bank', storage: true, exchange: false, payment: false, trading: false }
];
