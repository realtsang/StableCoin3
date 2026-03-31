/**
 * Stablecoins page: map of issued/approved stablecoins by country, ranking table
 */
let mapInstance, geoLayer;
let currentSort = 'supply';
let selectedCountryIso = null;

function getISOFromCountry(name) {
    const map = {
        'United States of America': 'US', 'United States': 'US', 'United Kingdom': 'GB', 'Canada': 'CA',
        'Germany': 'DE', 'France': 'FR', 'Japan': 'JP', 'China': 'CN', 'Australia': 'AU', 'Brazil': 'BR',
        'Singapore': 'SG', 'Hong Kong': 'HK', 'Czech Republic': 'CZ', 'Finland': 'FI'
    };
    return map[name] || null;
}

let popupPinned = false;

function initMap() {
    mapInstance = L.map('stablecoinsMap', {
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

            const countryCounts = {};
            (typeof STABLECOINS_LIST !== 'undefined' ? STABLECOINS_LIST : []).forEach(s => {
                const c = s.country === '—' ? null : s.country;
                if (c) countryCounts[c] = (countryCounts[c] || 0) + 1;
            });

            geoLayer = L.geoJSON(geojson, {
                style: (f) => getCountryStyle(f, countryCounts),
                onEachFeature: (feature, layer) => {
                    const iso = feature.properties.ISO_A2 || getISOFromCountry(feature.properties.ADMIN);
                    const name = feature.properties.ADMIN || 'Unknown';
                    const list = (typeof STABLECOINS_LIST !== 'undefined' ? STABLECOINS_LIST : []).filter(s => s.country === iso);
                    const count = list.length;
                    layer.bindTooltip(`${name}: ${count} stablecoin(s)`, { permanent: false, direction: 'top', className: 'map-tooltip' });
                    layer.on('click', () => {
                        popupPinned = !popupPinned;
                        if (!popupPinned) {
                            const box = document.getElementById('countryStablecoinsDetail');
                            if (box) box.style.display = 'none';
                        } else {
                            showCountryStablecoins(iso, name, list);
                        }
                    });
                    layer.on('mouseover', function () {
                        this.setStyle({ weight: 2, color: '#0891b2', fillOpacity: 0.9 });
                        this.bringToFront();
                        if (!popupPinned) showCountryStablecoins(iso, name, list);
                    });
                    layer.on('mouseout', function () {
                        this.setStyle(getCountryStyle(feature, countryCounts));
                        if (!popupPinned) {
                            const box = document.getElementById('countryStablecoinsDetail');
                            if (box) box.style.display = 'none';
                        }
                    });
                }
            }).addTo(mapInstance);

            const viewBounds = L.latLngBounds(L.latLng(-56, -170), L.latLng(84, 190));
            mapInstance.fitBounds(viewBounds, { padding: [5, 5], animate: false });
            mapInstance.setMaxBounds(viewBounds.pad(0.05));
        })
        .catch(() => {
            document.getElementById('stablecoinsMap').innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#94a3b8;">Map loading failed.</div>';
        });
}

function getCountryStyle(feature, countryCounts) {
    const iso = feature.properties.ISO_A2 || getISOFromCountry(feature.properties.ADMIN);
    const count = (countryCounts || {})[iso] || 0;
    return {
        fillColor: count > 0 ? '#22c55e' : '#e2e8f0',
        fillOpacity: count > 0 ? Math.min(0.9, 0.65 + count * 0.05) : 0.45,
        color: '#ffffff',
        weight: 0.8
    };
}

function showCountryStablecoins(iso, name, list) {
    selectedCountryIso = iso;
    const box = document.getElementById('countryStablecoinsDetail');
    if (!box) return;
    if (!list || list.length === 0) {
        box.innerHTML = `<strong>${name}</strong>: No issued/approved stablecoins in dataset.`;
        box.style.display = 'block';
        return;
    }
    let html = `<strong>${name}</strong> — Issued/approved stablecoins:<ul style="margin:0.5rem 0 0 1rem;">`;
    list.forEach(s => {
        html += `<li><strong>${escapeHtml(s.symbol)}</strong> (${s.name}) — ${s.mechanism}`;
        if (s.website) html += ` — <a href="${escapeHtml(s.website)}" target="_blank" rel="noopener">Website</a>`;
        if (s.onChainExample) html += ` — <code style="font-size:0.8rem">${escapeHtml(s.onChainExample.slice(0, 20))}…</code>`;
        html += '</li>';
    });
    html += '</ul>';
    box.innerHTML = html;
    box.style.display = 'block';
}

function escapeHtml(s) {
    if (s == null) return '';
    const div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
}

function sortStablecoins(list, sortBy) {
    const arr = [...list];
    if (sortBy === 'supply') arr.sort((a, b) => (b.supplyBillion || 0) - (a.supplyBillion || 0));
    else if (sortBy === 'country') arr.sort((a, b) => String(a.country).localeCompare(String(b.country)));
    else if (sortBy === 'blockchain') arr.sort((a, b) => String(a.blockchain || '').localeCompare(String(b.blockchain || '')));
    else if (sortBy === 'mechanism') arr.sort((a, b) => String(a.mechanism || '').localeCompare(String(b.mechanism || '')));
    return arr;
}

function renderTable() {
    const list = typeof STABLECOINS_LIST !== 'undefined' ? STABLECOINS_LIST : [];
    const sorted = sortStablecoins(list, currentSort);
    const tbody = document.getElementById('stablecoinsTableBody');
    if (!tbody) return;
    tbody.innerHTML = sorted.map((row, i) => `
        <tr>
            <td>${i + 1}</td>
            <td>${escapeHtml(row.symbol)}</td>
            <td>${escapeHtml(row.name)}</td>
            <td>${escapeHtml(row.country)}</td>
            <td>${row.supplyBillion != null ? row.supplyBillion : '—'}</td>
            <td>${escapeHtml((row.blockchain || '').slice(0, 40))}${(row.blockchain || '').length > 40 ? '…' : ''}</td>
            <td>${escapeHtml(row.mechanism)}</td>
            <td>${row.website ? `<a href="${escapeHtml(row.website)}" target="_blank" rel="noopener">Link</a>` : '—'}</td>
            <td>${row.onChainExample ? `<code style="font-size:0.75rem">${escapeHtml(row.onChainExample.slice(0, 16))}…</code>` : '—'}</td>
        </tr>
    `).join('');
}

function initRankButtons() {
    document.querySelectorAll('.rank-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.rank-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentSort = btn.dataset.sort;
            renderTable();
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initMap();
    initRankButtons();
    renderTable();
});
