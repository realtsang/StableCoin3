# StableCoin Tracker

A global dashboard for monitoring stablecoin policy status across countries, inspired by [CBDC Tracker](https://cbdctracker.org/).

## Pages

- **index.html** – Global Dashboard (homepage)
- **country-details.html** – Country list / browse
- **country.html** – Single country detail (e.g. `country.html?iso=US`)
- **news.html** – Latest policy news

## Features

### Homepage (Global Dashboard)
- **Top Navigation**: Global Dashboard, Country Details, News; search by Country / Fiat-pegged Stablecoins / Different Blockchains
- **Core Data Overview**: Framework Enacted, Framework in Development, Restricted or Limited, Countries Banning
- **Global Policy Map**: Color-coded (Green=Enacted, Yellow=In Development, Orange=Restricted, Gray=No Stance, Red=Banned)
  - Click country for details, hover for summary
  - Toggle view: Policy Status, Fiat-pegged, Asset-backed, Algorithmic
- **Policy Table**: Country, RCG Region, Agency, Status, Effective Year
- **Regional Distribution**: 6 FSB RCG regions with donut charts
- **Latest Policy Updates**: Scrollable feed with links to central banks and FSB

### Filter Sidebar (collapsible)
- Geographic Region (6 RCG regions, multi-select)
- Policy Status (multi-select)
- Stablecoin Type (Fiat-pegged, Asset-backed, Algorithmic, All)
- Time Range (year from/to)
- Save filter configuration, filter tags with quick clear

### Country Detail Page
- Country overview (name, region, agency, status, year)
- Policy timeline
- Detailed policy: Capital, Reserve, Segregation, Audit, Use Scenarios, Interest/Yield
- Regulatory scope (Fiat-pegged, Asset-backed, Algorithmic)
- Policy document links (central bank, etc.)

## Running Locally

```bash
python -m http.server 8000
# or
npx serve -p 8000
```

Then open http://localhost:8000 in Chrome, Edge, or Firefox.

## Tech Stack

- HTML5, CSS3, JavaScript
- Leaflet for interactive map
- Chart.js for regional charts
- Natural Earth GeoJSON for country boundaries

## Data

Sample data in `data.js`. Replace with API/database for production.
