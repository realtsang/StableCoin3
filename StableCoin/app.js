/**
 * StableCoin Tracker - Global Dashboard
 * Full implementation with filters, map interactions, table
 */

// Policy status mapping for charts (include pilot_sandbox)
const REGIONAL_DATA = {
    americas: { enacted: 11, pilot_sandbox: 2, in_development: 5, restricted: 3, no_stance: 8, banned: 1 },
    asia: { enacted: 14, pilot_sandbox: 0, in_development: 4, restricted: 2, no_stance: 6, banned: 2 },
    cis: { enacted: 3, pilot_sandbox: 0, in_development: 2, restricted: 2, no_stance: 2, banned: 1 },
    europe: { enacted: 18, pilot_sandbox: 0, in_development: 4, restricted: 1, no_stance: 5, banned: 0 },
    mena: { enacted: 6, pilot_sandbox: 0, in_development: 2, restricted: 3, no_stance: 4, banned: 1 },
    ssa: { enacted: 4, pilot_sandbox: 0, in_development: 1, restricted: 4, no_stance: 6, banned: 2 }
};

const regionToChartId = { americas: 'chartAmericas', asia: 'chartAsia', cis: 'chartCIS', europe: 'chartEurope', mena: 'chartMENA', ssa: 'chartSSA' };
const regionToStatsId = { americas: 'statsAmericas', asia: 'statsAsia', cis: 'statsCIS', europe: 'statsEurope', mena: 'statsMENA', ssa: 'statsSSA' };
const TIMELINE_MIN_YEAR = 2018;
const TIMELINE_MIN_MONTH_INDEX = TIMELINE_MIN_YEAR * 12;
const TIMELINE_MAX_MONTH_INDEX = new Date().getFullYear() * 12 + new Date().getMonth();

let mapInstance, geoLayer;
let visibleCountries = [];
let selectedTimelineMonthIndex = TIMELINE_MAX_MONTH_INDEX;
let mapViewMode = 'policy'; // 'policy' | 'fiat' | 'asset' | 'algo'
let currentTablePage = 1;
const TABLE_PAGE_SIZE = 10;
let currentUpdatesPage = 1;
const UPDATES_PAGE_SIZE = 3;

// Initialize map with click and hover
function initMap() {
    mapInstance = L.map('globalMap', {
        center: [20, 0],
        zoom: 1,
        minZoom: 1,
        maxZoom: 7,
        maxBoundsViscosity: 1.0,
        zoomControl: false,
        scrollWheelZoom: false,
        keyboard: false,
        worldCopyJump: false,
        attributionControl: false,
        zoomSnap: 0.25,
        zoomDelta: 0.5
    });

    L.control.zoom({ position: 'topright' }).addTo(mapInstance);

    fetch('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson')
        .then(res => res.json())
        .then(geojson => {
            geojson.features = geojson.features.filter(f => {
                const name = (f.properties.ADMIN || f.properties.NAME || '').toLowerCase();
                return name !== 'antarctica';
            });

            geoLayer = L.geoJSON(geojson, {
                style: (f) => getMapStyle(f),
                onEachFeature: (feature, layer) => {
                    const iso = feature.properties.ISO_A2 || getISOFromCountry(feature.properties.ADMIN);
                    const name = feature.properties.ADMIN || 'Unknown';
                    layer.bindTooltip(getTooltipHtml(iso, name), { permanent: false, direction: 'top', className: 'map-tooltip' });
                    layer.on('click', () => showCountryDetail(iso, name, true));
                    layer.on('mouseover', function () {
                        this.setStyle({ weight: 2, color: '#0891b2', fillOpacity: 0.9 });
                        this.bringToFront();
                        showCountryDetail(iso, name, false);
                    });
                    layer.on('mouseout', function () {
                        this.setStyle(getMapStyle(feature));
                        hideCountryDetailIfHover();
                    });
                }
            }).addTo(mapInstance);

            const viewBounds = L.latLngBounds(L.latLng(-56, -170), L.latLng(84, 190));
            mapInstance.fitBounds(viewBounds, { padding: [5, 5], animate: false });
            mapInstance.setMaxBounds(viewBounds.pad(0.05));
        })
        .catch(() => {
            document.getElementById('globalMap').innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#94a3b8;padding:2rem;">Map loading failed. Check network.</div>';
        });
}

function getMapStyle(feature) {
    const iso = feature.properties.ISO_A2 || getISOFromCountry(feature.properties.ADMIN);
    const filterState = getFilterState();
    const status = getCountryStatusForMonth(iso, selectedTimelineMonthIndex);
    const matches = countryMatchesFilter(iso, status, filterState);
    if (!matches) {
        return { fillColor: '#e2e8f0', fillOpacity: 0.45, color: '#ffffff', weight: 0.8 };
    }
    if (mapViewMode === 'fiat' || mapViewMode === 'asset' || mapViewMode === 'algo') {
        const data = COUNTRY_DATA[iso];
        const has = data && (
            (mapViewMode === 'fiat' && data.fiatPegged) ||
            (mapViewMode === 'asset' && data.assetBacked) ||
            (mapViewMode === 'algo' && data.algorithmic)
        );
        const color = has ? '#22c55e' : '#e2e8f0';
        return { fillColor: color, fillOpacity: has ? 0.8 : 0.45, color: '#ffffff', weight: 0.8 };
    }
    const color = POLICY_STATUS[status] ? POLICY_STATUS[status].color : '#9ca3af';
    return { fillColor: color, fillOpacity: 0.8, color: '#ffffff', weight: 0.8 };
}

let popupPinned = false;

function showCountryDetail(iso, name, pin = false) {
    const popup = document.getElementById('countryDetailPopup');
    if (pin) {
        popupPinned = !popupPinned;
        if (!popupPinned) {
            popup.style.display = 'none';
            return;
        }
    } else if (popupPinned) {
        return;
    }

    const data = typeof COUNTRY_DATA !== 'undefined' && COUNTRY_DATA[iso];
    const status = getCountryStatusForMonth(iso, selectedTimelineMonthIndex);
    const statusLabel = POLICY_STATUS[status] ? POLICY_STATUS[status].label : status;
    const stablecoins = getCurrentStablecoinNames(iso);

    let html = `<strong>${name}</strong><br>Status: ${statusLabel}`;
    html += `<br>Current stablecoins: ${stablecoins.length ? stablecoins.join(', ') : 'Not available'}`;
    if (data) {
        html += `<br>Region: ${data.region}<br>Agency: ${data.agency}`;
        html += `<br><a href="country.html?iso=${iso}">View full details →</a>`;
    } else {
        html += `<br><a href="country-details.html">Browse country list →</a>`;
    }
    popup.innerHTML = html;
    popup.style.display = 'block';
}

function hideCountryDetailIfHover() {
    if (!popupPinned) {
        const popup = document.getElementById('countryDetailPopup');
        if (popup) popup.style.display = 'none';
    }
}

function getCountryStatusForMonth(iso, monthIndex) {
    const year = Math.floor(monthIndex / 12);
    if (typeof HISTORICAL_POLICY_DATA !== 'undefined' && HISTORICAL_POLICY_DATA[year] && HISTORICAL_POLICY_DATA[year][iso] !== undefined) {
        return HISTORICAL_POLICY_DATA[year][iso];
    }
    const current = COUNTRY_POLICY_MAP[iso] || 'no_stance';
    const data = COUNTRY_DATA[iso];
    const effectiveYear = Number(data?.effectiveYear);
    const effectiveMonth = Number(data?.effectiveMonth || 1) - 1;
    const effectiveIndex = effectiveYear * 12 + effectiveMonth;
    if (!data || !data.effectiveYear || monthIndex >= effectiveIndex) return current;
    const gapYears = Math.ceil((effectiveIndex - monthIndex) / 12);
    const gap = Math.max(1, gapYears);
    if (current === 'banned') return gap <= 2 ? 'restricted' : 'no_stance';
    if (current === 'enacted') return gap <= 2 ? 'in_development' : 'no_stance';
    if (current === 'pilot_sandbox') return gap <= 2 ? 'in_development' : 'no_stance';
    if (current === 'in_development') return gap <= 2 ? 'restricted' : 'no_stance';
    if (current === 'restricted') return 'no_stance';
    return 'no_stance';
}

function getTooltipHtml(iso, name) {
    const status = getCountryStatusForMonth(iso, selectedTimelineMonthIndex);
    const statusLabel = POLICY_STATUS[status] ? POLICY_STATUS[status].label : status;
    const data = COUNTRY_DATA[iso];
    const symbols = getCurrentStablecoinNames(iso).slice(0, 4).join(', ');
    let tip = `${name}: ${statusLabel}`;
    if (data) tip += `<br>Regulator: ${data.agency}`;
    tip += `<br>Current stablecoins: ${symbols || 'Not available'}`;
    return tip;
}

function countryMatchesFilter(iso, status, state) {
    const data = COUNTRY_DATA[iso];
    if (state.regions.length && (!data || !state.regions.includes(data.region))) return false;
    if (state.status.length && !state.status.includes(status)) return false;
    const t = state.types[0] || 'all';
    if (t !== 'all' && data) {
        if (t === 'fiat' && !data.fiatPegged) return false;
        if (t === 'asset' && !data.assetBacked) return false;
        if (t === 'algo' && !data.algorithmic) return false;
    }
    const y = data?.effectiveYear ? Number(data.effectiveYear) : null;
    if (state.yearFrom && y && y < Number(state.yearFrom)) return false;
    if (state.yearTo && y && y > Number(state.yearTo)) return false;
    return true;
}

function getCurrentStablecoinNames(iso) {
    const issuers = (typeof COUNTRY_STABLECOIN_ISSUERS !== 'undefined' && COUNTRY_STABLECOIN_ISSUERS[iso]) ? COUNTRY_STABLECOIN_ISSUERS[iso] : [];
    return [...new Set(issuers.map(i => i.name).filter(Boolean))];
}

function getFallbackLogo(label) {
    const text = (label || '?').toString().trim().slice(0, 2).toUpperCase() || '?';
    return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='16' fill='%230891b2'/%3E%3Ctext x='16' y='21' text-anchor='middle' fill='white' font-size='11' font-family='Arial'%3E${encodeURIComponent(text)}%3C/text%3E%3C/svg%3E`;
}

function applyMapStyles() {
    if (!geoLayer) return;
    geoLayer.eachLayer(layer => {
        if (!layer.feature) return;
        const feature = layer.feature;
        const iso = feature.properties.ISO_A2 || getISOFromCountry(feature.properties.ADMIN);
        const name = feature.properties.ADMIN || (COUNTRY_NAMES[iso] || iso || 'Unknown');
        layer.setStyle(getMapStyle(feature));
        if (layer.getTooltip()) layer.setTooltipContent(getTooltipHtml(iso, name));
    });
}

function getISOFromCountry(name) {
    const map = {
        'United States of America': 'US', 'United States': 'US', 'United Kingdom': 'GB', 'Canada': 'CA',
        'Germany': 'DE', 'France': 'FR', 'Japan': 'JP', 'China': 'CN', 'Australia': 'AU', 'Brazil': 'BR',
        'India': 'IN', 'South Korea': 'KR', 'Singapore': 'SG', 'Hong Kong': 'HK', 'Netherlands': 'NL',
        'Switzerland': 'CH', 'Spain': 'ES', 'Italy': 'IT', 'Russia': 'RU', 'South Africa': 'ZA',
        'Nigeria': 'NG', 'Kenya': 'KE', 'United Arab Emirates': 'AE', 'Saudi Arabia': 'SA', 'Turkey': 'TR',
        'Mexico': 'MX', 'Argentina': 'AR', 'Poland': 'PL', 'Sweden': 'SE', 'Norway': 'NO', 'Denmark': 'DK',
        'Finland': 'FI', 'Belgium': 'BE', 'Austria': 'AT', 'Portugal': 'PT', 'Ireland': 'IE',
        'New Zealand': 'NZ', 'Thailand': 'TH', 'Malaysia': 'MY', 'Indonesia': 'ID', 'Philippines': 'PH',
        'Vietnam': 'VN', 'Kazakhstan': 'KZ', 'Ukraine': 'UA', 'Egypt': 'EG', 'Qatar': 'QA', 'Bahrain': 'BH',
        'Oman': 'OM', 'Kuwait': 'KW', 'Morocco': 'MA', 'Tunisia': 'TN', 'Ghana': 'GH', 'Tanzania': 'TZ',
        'Uganda': 'UG', 'Chile': 'CL', 'Colombia': 'CO', 'Peru': 'PE', 'Jamaica': 'JM',
        'Trinidad and Tobago': 'TT', 'Uruguay': 'UY', 'Paraguay': 'PY', 'Bolivia': 'BO',
        'Ecuador': 'EC', 'Bangladesh': 'BD', 'Pakistan': 'PK'
    };
    return map[name] || null;
}

// Build cell with first N items + "hover to show all" for the rest
function buildLogoCell(items, visibleCount, getLogoUrl, getLabel, openUp = false, alignRight = false) {
    if (!items || items.length === 0) return '<td class="logo-cell">—</td>';
    const logos = typeof STABLECOIN_LOGOS !== 'undefined' ? STABLECOIN_LOGOS : {};
    const visible = items.slice(0, visibleCount);
    const rest = items.slice(visibleCount);
    const wrapClass = `stablecoin-more-wrap${openUp ? ' drop-up' : ''}${alignRight ? ' align-right' : ''}`;
    let html = '<td class="logo-cell"><div class="logo-cell-inner">';
    const defaultLogo = logos.default || getFallbackLogo('?');
    visible.forEach(item => {
        const rawLabel = getLabel ? getLabel(item) : (item && item.name != null ? item.name : item);
        const key = item && item.name != null ? item.name : (typeof item === 'string' ? item : rawLabel);
        const logo = getLogoUrl ? (logos[key] || getFallbackLogo(rawLabel) || defaultLogo) : null;
        const label = rawLabel;
        if (logo) {
            html += `<span class="stablecoin-item" title="${escapeHtml(label)}"><img src="${escapeHtml(logo)}" alt="" class="stablecoin-logo" data-fallback="${escapeHtml(defaultLogo)}" onerror="if(this.dataset.fallback)this.src=this.dataset.fallback">${escapeHtml(label)}</span>`;
        } else {
            html += `<span class="stablecoin-item">${escapeHtml(label)}</span>`;
        }
    });
    if (rest.length > 0) {
        const restList = rest.map(r => getLabel ? getLabel(r) : (r && r.name != null ? r.name : r));
        const restHtml = restList.map((label, idx) => {
            if (getLogoUrl) {
                const source = rest[idx];
                const key = source && source.name ? source.name : (typeof source === 'string' ? source : label);
                const logo = logos[key] || getFallbackLogo(label) || defaultLogo;
                return `<span class="hover-item"><img src="${escapeHtml(logo)}" alt="" class="stablecoin-logo"> ${escapeHtml(label)}</span>`;
            }
            return `<span class="hover-item">${escapeHtml(label)}</span>`;
        }).join('');
        html += `<span class="${wrapClass}"><span class="stablecoin-more">+${rest.length} more</span><span class="stablecoin-hover-list">${restHtml}</span></span>`;
    }
    html += '</div></td>';
    return html;
}
function escapeHtml(s) {
    if (s == null) return '';
    const div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
}

// Build policy table
function buildPolicyTable() {
    const tbody = document.getElementById('policyTableBody');
    if (!tbody) return;
    const issuersMap = typeof COUNTRY_STABLECOIN_ISSUERS !== 'undefined' ? COUNTRY_STABLECOIN_ISSUERS : {};
    const providersMap = typeof COUNTRY_SERVICE_PROVIDERS !== 'undefined' ? COUNTRY_SERVICE_PROVIDERS : {};
    const countries = Object.entries(COUNTRY_POLICY_MAP).map(([iso]) => {
        const data = COUNTRY_DATA[iso];
        const issuers = issuersMap[iso] || [];
        const providers = providersMap[iso] || [];
        const status = getCountryStatusForMonth(iso, selectedTimelineMonthIndex);
        return {
            iso,
            name: data ? data.name : (COUNTRY_NAMES[iso] || iso),
            region: data ? data.region : '—',
            agency: data ? data.agency : '—',
            status,
            year: data ? data.effectiveYear : '—',
            issuers,
            providers
        };
    });
    const state = getFilterState();
    const filtered = countries.filter(c => countryMatchesFilter(c.iso, c.status, state));
    visibleCountries = filtered;
    const totalPages = Math.max(1, Math.ceil(filtered.length / TABLE_PAGE_SIZE));
    currentTablePage = Math.min(currentTablePage, totalPages);
    const pageStart = (currentTablePage - 1) * TABLE_PAGE_SIZE;
    const pageCountries = filtered.slice(pageStart, pageStart + TABLE_PAGE_SIZE);
    const VISIBLE = 2;
    tbody.innerHTML = pageCountries.map((c, idx) => {
        const openUp = idx >= pageCountries.length - 2;
        const issuerCell = buildLogoCell(c.issuers, VISIBLE, true, item => item.trademark ? `${item.name} (${item.trademark})` : item.name, openUp, false);
        const providerCell = buildLogoCell(c.providers, VISIBLE, true, null, openUp, true);
        return `
        <tr>
            <td>${escapeHtml(c.name)}</td>
            <td>${escapeHtml(c.agency)}</td>
            <td><span class="table-status status-${c.status} js-country-focus" data-iso="${escapeHtml(c.iso)}">${escapeHtml(POLICY_STATUS[c.status] ? POLICY_STATUS[c.status].label : c.status)}</span></td>
            <td>${c.year}</td>
            ${issuerCell}
            ${providerCell}
            <td><a href="country.html?iso=${c.iso}">View</a></td>
        </tr>
    `;
    }).join('');
    tbody.querySelectorAll('.js-country-focus').forEach(el => {
        el.addEventListener('click', () => focusCountryOnMap(el.dataset.iso));
    });
    updateTablePagination(totalPages);
}

function focusCountryOnMap(iso) {
    if (!iso || !mapInstance || !geoLayer) return;
    const mapSection = document.querySelector('.map-section');
    if (mapSection) mapSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    let matched = null;
    geoLayer.eachLayer(layer => {
        if (!layer.feature) return;
        const layerIso = layer.feature.properties.ISO_A2 || getISOFromCountry(layer.feature.properties.ADMIN);
        if (layerIso === iso) matched = layer;
    });
    if (!matched) return;
    const name = matched.feature.properties.ADMIN || COUNTRY_NAMES[iso] || iso;
    mapInstance.fitBounds(matched.getBounds(), { maxZoom: 5, animate: true });
    matched.setStyle({ weight: 2, color: '#0ea5e9' });
    setTimeout(() => matched.setStyle(getMapStyle(matched.feature)), 1200);
    showCountryDetail(iso, name);
}

function updateTablePagination(totalPages) {
    const pageInfo = document.getElementById('tablePageInfo');
    const prevBtn = document.getElementById('tablePrevPage');
    const nextBtn = document.getElementById('tableNextPage');
    if (pageInfo) pageInfo.textContent = `Page ${currentTablePage} of ${totalPages}`;
    if (prevBtn) prevBtn.disabled = currentTablePage <= 1;
    if (nextBtn) nextBtn.disabled = currentTablePage >= totalPages;
}

function refreshDashboard() {
    buildPolicyTable();
    updateFilterTags();
    applyMapStyles();
    updateTimelineStats();
    updateIndicatorStats();
}

// Filter sidebar
function initFilters() {
    const sidebar = document.getElementById('filterSidebar');
    const toggle = document.getElementById('filterToggle');
    const clearBtn = document.getElementById('clearFilters');

    toggle?.addEventListener('click', () => sidebar?.classList.toggle('collapsed'));
    clearBtn?.addEventListener('click', clearAllFilters);

    // Update filter tags on change
    ['filterRegions', 'filterStatus', 'filterStablecoinType'].forEach(id => {
        document.getElementById(id)?.addEventListener('change', () => {
            currentTablePage = 1;
            refreshDashboard();
        });
    });
    document.getElementById('filterYearFrom')?.addEventListener('input', () => { currentTablePage = 1; refreshDashboard(); });
    document.getElementById('filterYearTo')?.addEventListener('input', () => { currentTablePage = 1; refreshDashboard(); });
    document.getElementById('tablePrevPage')?.addEventListener('click', () => {
        if (currentTablePage > 1) {
            currentTablePage -= 1;
            buildPolicyTable();
        }
    });
    document.getElementById('tableNextPage')?.addEventListener('click', () => {
        currentTablePage += 1;
        buildPolicyTable();
    });
}

function getFilterState() {
    const regions = [document.getElementById('filterRegions')?.value].filter(Boolean);
    const status = [document.getElementById('filterStatus')?.value].filter(Boolean);
    const selectedType = document.getElementById('filterStablecoinType')?.value || 'all';
    const types = [selectedType];
    return { regions, status, types, yearFrom: document.getElementById('filterYearFrom')?.value, yearTo: document.getElementById('filterYearTo')?.value };
}

function applyFilterConfig(config) {
    const regionValue = Array.isArray(config.regions) ? (config.regions[0] || '') : (config.regions || '');
    const statusValue = Array.isArray(config.status) ? (config.status[0] || '') : (config.status || '');
    const typeValue = Array.isArray(config.types) ? (config.types[0] || 'all') : (config.types || 'all');
    const regionSelect = document.getElementById('filterRegions');
    const statusSelect = document.getElementById('filterStatus');
    const typeSelect = document.getElementById('filterStablecoinType');
    if (regionSelect) regionSelect.value = regionValue;
    if (statusSelect) statusSelect.value = statusValue;
    if (typeSelect) typeSelect.value = typeValue;
    if (config.yearFrom) document.getElementById('filterYearFrom').value = config.yearFrom;
    if (config.yearTo) document.getElementById('filterYearTo').value = config.yearTo;
    refreshDashboard();
}

function clearAllFilters() {
    const regionSelect = document.getElementById('filterRegions');
    const statusSelect = document.getElementById('filterStatus');
    const typeSelect = document.getElementById('filterStablecoinType');
    if (regionSelect) regionSelect.value = '';
    if (statusSelect) statusSelect.value = '';
    if (typeSelect) typeSelect.value = 'all';
    document.getElementById('filterYearFrom').value = '';
    document.getElementById('filterYearTo').value = '';
    currentTablePage = 1;
    refreshDashboard();
}

function updateFilterTags() {
    // Filter tags removed by design request.
}

function clearFilterByValue(value) {
    if (value === '__yearFrom__') document.getElementById('filterYearFrom').value = '';
    else if (value === '__yearTo__') document.getElementById('filterYearTo').value = '';
    else {
        const input = document.querySelector(`#filterRegions input[value="${value}"]`) || document.querySelector(`#filterStatus input[value="${value}"]`) || document.querySelector(`#filterStablecoinType input[value="${value}"]`);
        if (input) input.checked = false;
    }
    refreshDashboard();
}

function initTimeline() {
    const slider = document.getElementById('timelineSlider');
    const yearLabel = document.getElementById('timelineYearLabel');
    if (!slider || !yearLabel) return;
    slider.min = String(TIMELINE_MIN_MONTH_INDEX);
    slider.max = String(TIMELINE_MAX_MONTH_INDEX);
    slider.value = String(selectedTimelineMonthIndex);
    yearLabel.textContent = formatMonthLabel(selectedTimelineMonthIndex);
    slider.addEventListener('input', () => {
        selectedTimelineMonthIndex = Number(slider.value);
        yearLabel.textContent = formatMonthLabel(selectedTimelineMonthIndex);
        currentTablePage = 1;
        refreshDashboard();
    });
}

function formatMonthLabel(monthIndex) {
    const y = Math.floor(monthIndex / 12);
    const m = monthIndex % 12;
    const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${y} ${names[m]}`;
}

function updateTimelineStats() {
    const counts = { enacted: 0, pilot_sandbox: 0, in_development: 0, restricted: 0, no_stance: 0, banned: 0 };
    visibleCountries.forEach(c => { counts[c.status] = (counts[c.status] || 0) + 1; });
    const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = String(value); };
    set('timelineCountEnacted', counts.enacted);
    set('timelineCountPilot', counts.pilot_sandbox);
    set('timelineCountDev', counts.in_development);
    set('timelineCountRestricted', counts.restricted);
    set('timelineCountNoStance', counts.no_stance);
    set('timelineCountBanned', counts.banned);
}

function updateIndicatorStats() {
    const all = Object.keys(COUNTRY_POLICY_MAP).map(iso => getCountryStatusForMonth(iso, selectedTimelineMonthIndex));
    const count = s => all.filter(v => v === s).length;
    const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = String(value); };
    set('statEnacted', count('enacted'));
    set('statPilot', count('pilot_sandbox'));
    set('statDevelopment', count('in_development'));
    set('statRestricted', count('restricted'));
    set('statBanned', count('banned'));
}

function initUpdatesPagination() {
    const prev = document.getElementById('updatesPrevPage');
    const next = document.getElementById('updatesNextPage');
    prev?.addEventListener('click', () => {
        if (currentUpdatesPage > 1) {
            currentUpdatesPage -= 1;
            renderUpdatesPage();
        }
    });
    next?.addEventListener('click', () => {
        currentUpdatesPage += 1;
        renderUpdatesPage();
    });
    renderUpdatesPage();
}

function renderUpdatesPage() {
    const list = document.getElementById('updatesList');
    const pageInfo = document.getElementById('updatesPageInfo');
    const prev = document.getElementById('updatesPrevPage');
    const next = document.getElementById('updatesNextPage');
    if (!list) return;
    const cards = [...list.querySelectorAll('.update-card')];
    const totalPages = Math.max(1, Math.ceil(cards.length / UPDATES_PAGE_SIZE));
    currentUpdatesPage = Math.min(currentUpdatesPage, totalPages);
    const start = (currentUpdatesPage - 1) * UPDATES_PAGE_SIZE;
    cards.forEach((card, idx) => {
        card.style.display = idx >= start && idx < start + UPDATES_PAGE_SIZE ? '' : 'none';
    });
    if (pageInfo) pageInfo.textContent = `Page ${currentUpdatesPage} of ${totalPages}`;
    if (prev) prev.disabled = currentUpdatesPage <= 1;
    if (next) next.disabled = currentUpdatesPage >= totalPages;
}

// Regional charts with new status labels (include Pilot/Sandbox)
function createRegionalChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    const labels = ['Framework Enacted', 'Pilot/Sandbox', 'In Development', 'Restricted', 'No Clear Stance', 'Banned'];
    const values = [data.enacted || 0, data.pilot_sandbox || 0, data.in_development || 0, data.restricted || 0, data.no_stance || 0, data.banned || 0];
    const colors = ['#22c55e', '#06b6d4', '#eab308', '#f97316', '#9ca3af', '#ef4444'];
    new Chart(ctx, {
        type: 'doughnut',
        data: { labels, datasets: [{ data: values, backgroundColor: colors, borderColor: '#ffffff', borderWidth: 2 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '60%' }
    });
}

function initRegionalCharts() {
    Object.entries(regionToChartId).forEach(([region, id]) => createRegionalChart(id, REGIONAL_DATA[region]));
    Object.entries(regionToStatsId).forEach(([region, id]) => {
        const el = document.getElementById(id);
        if (el) {
            const d = REGIONAL_DATA[region];
            el.innerHTML = `<span class="regional-stat">Enacted: <strong>${d.enacted}</strong></span>
                <span class="regional-stat">Pilot: <strong>${d.pilot_sandbox || 0}</strong></span>
                <span class="regional-stat">In Dev: <strong>${d.in_development}</strong></span>
                <span class="regional-stat">Banned: <strong>${d.banned}</strong></span>`;
        }
    });
}

function initMapViewDropdown() {
    const sel = document.getElementById('mapViewSelect');
    if (!sel) return;
    sel.addEventListener('change', () => {
        mapViewMode = sel.value;
        applyMapStyles();
    });
}

// Search
function initSearch() {
    const input = document.getElementById('searchInput');
    if (!input) return;
    document.querySelectorAll('.search-option').forEach(btn => {
        btn.addEventListener('click', () => {
            const f = btn.dataset.filter;
            input.placeholder = f === 'country' ? 'Search by country...' : f === 'fiat' ? 'Search Fiat-pegged Stablecoins...' : 'Search by blockchain...';
            input.focus();
        });
    });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    selectedTimelineMonthIndex = TIMELINE_MAX_MONTH_INDEX;
    initMap();
    initMapViewDropdown();
    initRegionalCharts();
    initFilters();
    initTimeline();
    initSearch();
    initUpdatesPagination();
    refreshDashboard();
});
