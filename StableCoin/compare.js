/**
 * compare.js — Country Policy Comparison
 * Populates the two dropdowns with all countries and renders
 * a side-by-side comparison table when the user clicks Compare.
 */

(function () {
    'use strict';

    /* ── Populate dropdowns ── */
    function populateSelects() {
        const selectA = document.getElementById('countryA');
        const selectB = document.getElementById('countryB');
        if (!selectA || !selectB) return;

        // Sort countries alphabetically by name
        const sorted = Object.entries(COUNTRY_NAMES).sort((a, b) =>
            a[1].localeCompare(b[1])
        );

        sorted.forEach(([iso, name]) => {
            const optA = document.createElement('option');
            optA.value = iso;
            optA.textContent = name;
            selectA.appendChild(optA);

            const optB = document.createElement('option');
            optB.value = iso;
            optB.textContent = name;
            selectB.appendChild(optB);
        });
    }

    /* ── Status badge HTML ── */
    function statusBadge(statusKey) {
        if (!statusKey) return '<span class="no-detail-notice">—</span>';
        const s = POLICY_STATUS[statusKey];
        if (!s) return statusKey;
        return `<span class="status-badge" style="background:${s.color}22;color:${s.color};">
                    <span class="dot" style="background:${s.color};"></span>
                    ${s.label}
                </span>`;
    }

    /* ── Type pill HTML ── */
    function typePill(label, allowed) {
        return `<span class="type-pill ${allowed ? 'yes' : 'no'}">${label}</span>`;
    }

    /* ── Get all data for one country ── */
    function getCountryInfo(iso) {
        const name = COUNTRY_NAMES[iso] || iso;
        const detail = COUNTRY_DATA[iso] || null;
        const statusKey = detail ? detail.status : (COUNTRY_POLICY_MAP[iso] || null);

        return {
            iso,
            name,
            statusKey,
            region:       detail ? detail.region         : '—',
            agency:       detail ? detail.agency         : '—',
            effectiveYear: detail ? detail.effectiveYear  : '—',
            fiatPegged:   detail ? detail.fiatPegged     : null,
            assetBacked:  detail ? detail.assetBacked    : null,
            algorithmic:  detail ? detail.algorithmic    : null,
            capitalReq:   detail ? detail.capitalReq     : null,
            reserveReq:   detail ? detail.reserveReq     : null,
            segregation:  detail ? detail.segregation    : null,
            audit:        detail ? detail.audit          : null,
            useScenarios: detail ? detail.useScenarios   : null,
            interestYield: detail ? detail.interestYield : null,
            centralBank:  detail ? detail.centralBank    : null,
            hasDetail:    !!detail
        };
    }

    /* ── Cell value (with fallback) ── */
    function cell(val, fallback) {
        if (val === null || val === undefined) {
            return `<span class="no-detail-notice">${fallback || 'No detailed data available'}</span>`;
        }
        return val;
    }

    /* ── Render comparison table ── */
    function renderComparison(isoA, isoB) {
        const a = getCountryInfo(isoA);
        const b = getCountryInfo(isoB);

        /* Rows definition: [label, cellA_html, cellB_html, highlightIfDiff] */
        const rows = [
            {
                label: 'Regulatory Status',
                a: statusBadge(a.statusKey),
                b: statusBadge(b.statusKey),
                diff: a.statusKey !== b.statusKey
            },
            {
                label: 'Region',
                a: cell(a.region !== '—' ? a.region : null),
                b: cell(b.region !== '—' ? b.region : null),
                diff: a.region !== b.region
            },
            {
                label: 'Regulatory Agency',
                a: cell(a.agency !== '—' ? a.agency : null),
                b: cell(b.agency !== '—' ? b.agency : null),
                diff: a.agency !== b.agency
            },
            {
                label: 'Framework Effective Year',
                a: cell(a.effectiveYear !== '—' ? String(a.effectiveYear) : null),
                b: cell(b.effectiveYear !== '—' ? String(b.effectiveYear) : null),
                diff: a.effectiveYear !== b.effectiveYear
            },
            {
                label: 'Permitted Stablecoin Types',
                a: a.hasDetail
                    ? typePill('Fiat-pegged', a.fiatPegged) + typePill('Asset-backed', a.assetBacked) + typePill('Algorithmic', a.algorithmic)
                    : '<span class="no-detail-notice">No detailed data available</span>',
                b: b.hasDetail
                    ? typePill('Fiat-pegged', b.fiatPegged) + typePill('Asset-backed', b.assetBacked) + typePill('Algorithmic', b.algorithmic)
                    : '<span class="no-detail-notice">No detailed data available</span>',
                diff: a.hasDetail && b.hasDetail && (
                    a.fiatPegged !== b.fiatPegged ||
                    a.assetBacked !== b.assetBacked ||
                    a.algorithmic !== b.algorithmic
                )
            },
            {
                label: 'Capital Requirements',
                a: cell(a.capitalReq),
                b: cell(b.capitalReq),
                diff: a.capitalReq !== b.capitalReq
            },
            {
                label: 'Reserve Requirements',
                a: cell(a.reserveReq),
                b: cell(b.reserveReq),
                diff: a.reserveReq !== b.reserveReq
            },
            {
                label: 'Asset Segregation',
                a: cell(a.segregation),
                b: cell(b.segregation),
                diff: a.segregation !== b.segregation
            },
            {
                label: 'Audit Requirements',
                a: cell(a.audit),
                b: cell(b.audit),
                diff: a.audit !== b.audit
            },
            {
                label: 'Permitted Use Scenarios',
                a: cell(a.useScenarios),
                b: cell(b.useScenarios),
                diff: a.useScenarios !== b.useScenarios
            },
            {
                label: 'Interest / Yield',
                a: cell(a.interestYield),
                b: cell(b.interestYield),
                diff: a.interestYield !== b.interestYield
            },
            {
                label: 'Central Bank / Regulator',
                a: a.centralBank
                    ? `<a class="cb-link" href="${a.centralBank}" target="_blank" rel="noopener">Official website ↗</a>`
                    : '<span class="no-detail-notice">—</span>',
                b: b.centralBank
                    ? `<a class="cb-link" href="${b.centralBank}" target="_blank" rel="noopener">Official website ↗</a>`
                    : '<span class="no-detail-notice">—</span>',
                diff: false
            }
        ];

        /* Count differences */
        const diffCount = rows.filter(r => r.diff).length;

        /* Build table HTML */
        const headerA = `<span class="country-flag-code">${a.iso}</span>${a.name}`;
        const headerB = `<span class="country-flag-code">${b.iso}</span>${b.name}`;

        let rowsHTML = rows.map(r => `
            <tr${r.diff ? ' class="diff-highlight"' : ''}>
                <td class="row-label">${r.label}</td>
                <td>${r.a}</td>
                <td>${r.b}</td>
            </tr>
        `).join('');

        const summaryHTML = diffCount > 0
            ? `<p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:1rem;">
                   <strong style="color:var(--text-primary);">${diffCount} difference${diffCount > 1 ? 's' : ''}</strong> found between these two frameworks.
                   <span style="display:inline-block;width:10px;height:10px;background:rgba(234,179,8,0.25);border:1px solid rgba(234,179,8,0.5);border-radius:2px;margin-left:0.4rem;vertical-align:middle;"></span>
                   <span style="font-size:0.8rem;vertical-align:middle;"> = differs</span>
               </p>`
            : `<p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:1rem;">
                   Both countries have <strong style="color:var(--text-primary);">identical</strong> policy data across all tracked fields.
               </p>`;

        return `
            ${summaryHTML}
            <div class="compare-table-wrap">
                <table class="compare-table">
                    <thead>
                        <tr>
                            <th>Policy Field</th>
                            <th class="col-country-header">${headerA}</th>
                            <th class="col-country-header">${headerB}</th>
                        </tr>
                    </thead>
                    <tbody>${rowsHTML}</tbody>
                </table>
            </div>
        `;
    }

    /* ── Handle Compare button click ── */
    function handleCompare() {
        const isoA = document.getElementById('countryA').value;
        const isoB = document.getElementById('countryB').value;
        const placeholder = document.getElementById('comparePlaceholder');
        const result = document.getElementById('compareResult');

        if (!isoA || !isoB) {
            alert('Please select both countries before comparing.');
            return;
        }
        if (isoA === isoB) {
            alert('Please select two different countries.');
            return;
        }

        placeholder.style.display = 'none';
        result.style.display = 'block';
        result.innerHTML = renderComparison(isoA, isoB);

        /* Smooth scroll to results */
        result.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    /* ── Also compare on dropdown change if both are set ── */
    function autoCompare() {
        const isoA = document.getElementById('countryA').value;
        const isoB = document.getElementById('countryB').value;
        if (isoA && isoB && isoA !== isoB) {
            handleCompare();
        }
    }

    /* ── Init ── */
    document.addEventListener('DOMContentLoaded', function () {
        populateSelects();

        document.getElementById('compareBtn').addEventListener('click', handleCompare);
        document.getElementById('countryA').addEventListener('change', autoCompare);
        document.getElementById('countryB').addEventListener('change', autoCompare);
    });

}());
