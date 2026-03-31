/**
 * country-details.js
 * Renders the 8-dimension × 30-indicator policy profile for a selected country.
 */

(function () {
    'use strict';

    /* ── Dimension config ── */
    const DIMENSIONS = [
        {
            key: 'entity',
            label: 'Entity Qualification',
            color: '#3b82f6',
            bg: 'rgba(59,130,246,0.12)',
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/></svg>`,
            indicators: [
                { key: 'legalEntity',        label: 'Legal Entity Required' },
                { key: 'directorsResidency', label: 'Directors\' Residency' },
                { key: 'localOps',           label: 'Local Operations' },
                { key: 'bgCheck',            label: 'Background Checks' },
                { key: 'complianceOfficer',  label: 'Compliance Officer' }
            ]
        },
        {
            key: 'financial',
            label: 'Financial Prudence',
            color: '#22c55e',
            bg: 'rgba(34,197,94,0.12)',
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
            indicators: [
                { key: 'minCapital',          label: 'Minimum Paid-in Capital' },
                { key: 'dynamicCapital',      label: 'Dynamic Capital Requirement' },
                { key: 'issuanceSensitivity', label: 'Issuance Size Sensitivity' }
            ]
        },
        {
            key: 'reserve',
            label: 'Reserve Management',
            color: '#06b6d4',
            bg: 'rgba(6,182,212,0.12)',
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
            indicators: [
                { key: 'pegCurrency',       label: 'Peg Currency Restrictions' },
                { key: 'eligibleAssets',    label: 'Eligible Reserve Assets' },
                { key: 'legalSegregation',  label: 'Legal Segregation Method' },
                { key: 'interestToHolders', label: 'Interest Paid to Holders' },
                { key: 'ringFencing',       label: 'Ring-fencing Level' }
            ]
        },
        {
            key: 'operational',
            label: 'Operational Compliance',
            color: '#f97316',
            bg: 'rgba(249,115,22,0.12)',
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
            indicators: [
                { key: 'kyc',        label: 'KYC' },
                { key: 'aml',        label: 'AML' },
                { key: 'cft',        label: 'CFT' },
                { key: 'kyt',        label: 'KYT' },
                { key: 'travelRule', label: 'Travel Rule Threshold' },
                { key: 'blacklist',  label: 'Blacklist Management' },
                { key: 'txLimits',   label: 'Transaction / Position Limits' }
            ]
        },
        {
            key: 'transparency',
            label: 'Transparency',
            color: '#eab308',
            bg: 'rgba(234,179,8,0.12)',
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
            indicators: [
                { key: 'disclosureFreq',    label: 'Disclosure Frequency' },
                { key: 'attestationFreq',   label: 'Attestation Frequency' },
                { key: 'annualAudit',       label: 'Annual Audit' },
                { key: 'reserveAudit',      label: 'Reserve Composition Audit' },
                { key: 'onChainRecon',      label: 'On-chain Real-time Reconciliation' },
                { key: 'mandatoryTimeline', label: 'Mandatory Disclosure Timeline' }
            ]
        },
        {
            key: 'technology',
            label: 'Technology Compliance',
            color: '#8b5cf6',
            bg: 'rgba(139,92,246,0.12)',
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
            indicators: [
                { key: 'smartContractAudit', label: 'Smart Contract Audit' },
                { key: 'keyManagement',      label: 'Key Management Architecture' },
                { key: 'dataPrivacy',        label: 'Data Privacy / Storage Restrictions' },
                { key: 'disasterRecovery',   label: 'Disaster Recovery Requirements' },
                { key: 'interoperability',   label: 'Interoperability & Cross-chain Security' }
            ]
        },
        {
            key: 'efficiency',
            label: 'Operational Efficiency',
            color: '#6366f1',
            bg: 'rgba(99,102,241,0.12)',
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
            indicators: [
                { key: 'redemptionRight',     label: 'Direct Redemption Right' },
                { key: 'redemptionTimeline',  label: 'Redemption Timeline' },
                { key: 'redemptionThreshold', label: 'Redemption Threshold' },
                { key: 'redemptionFees',      label: 'Redemption Fees' },
                { key: 'fiatRamp',            label: 'Fiat On/Off-ramp Capabilities' }
            ]
        },
        {
            key: 'commercial',
            label: 'Commercial Value',
            color: '#f43f5e',
            bg: 'rgba(244,63,94,0.12)',
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
            indicators: [
                { key: 'licensingStatus',    label: 'Licensing / Regulatory Status' },
                { key: 'marketAccess',       label: 'Market Access Permissions' },
                { key: 'bizDiversification', label: 'Business Diversification Permissions' }
            ]
        }
    ];

    /* ── Badge helper ── */
    function valueBadge(val) {
        if (val === null || val === undefined) return '<span style="color:var(--text-muted);font-style:italic;">—</span>';
        const s = String(val).trim();
        const lo = s.toLowerCase();
        if (lo === 'yes')  return `<span class="badge-yes">Yes</span>`;
        if (lo === 'no')   return `<span class="badge-no">No</span>`;
        // starts with Yes/No + extra text
        if (lo.startsWith('yes')) return `<span class="badge-yes">Yes</span> <span style="color:var(--text-muted);font-size:0.78rem;">${s.slice(3).replace(/^[\s(–-]+/, '')}</span>`;
        if (lo.startsWith('no'))  return `<span class="badge-no">No</span> <span style="color:var(--text-muted);font-size:0.78rem;">${s.slice(2).replace(/^[\s(–-]+/, '')}</span>`;
        // Encouraged / Optional / Partial
        if (lo === 'encouraged' || lo === 'optional') return `<span class="badge-partial">${s}</span>`;
        if (lo.startsWith('partial')) return `<span class="badge-partial">Partial</span> <span style="color:var(--text-muted);font-size:0.78rem;">${s.slice(7).replace(/^[\s(–-]+/, '')}</span>`;
        return `<span>${s}</span>`;
    }

    /* ── Build a dimension card ── */
    function buildDimCard(dim, data, openByDefault) {
        const dimData = data[dim.key];
        const rows = dim.indicators.map(ind => {
            const val = dimData ? dimData[ind.key] : null;
            return `
                <div class="cd-indicator">
                    <span class="cd-indicator-label">${ind.label}</span>
                    <span class="cd-indicator-value">${valueBadge(val)}</span>
                </div>`;
        }).join('');

        return `
            <div class="cd-dim-card ${openByDefault ? 'open' : ''}" data-dim="${dim.key}">
                <div class="cd-dim-header" onclick="this.parentElement.classList.toggle('open')">
                    <div class="cd-dim-icon" style="background:${dim.bg}; color:${dim.color};">${dim.icon}</div>
                    <h3 style="color:${dim.color};">${dim.label}</h3>
                    <span class="cd-dim-count">${dim.indicators.length} indicators</span>
                    <svg class="cd-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
                </div>
                <div class="cd-dim-body">${rows}</div>
            </div>`;
    }

    /* ── Render full detail panel ── */
    function renderDetail(iso) {
        const name       = COUNTRY_NAMES[iso] || iso;
        const statusKey  = COUNTRY_POLICY_MAP[iso] || null;
        const status     = statusKey ? POLICY_STATUS[statusKey] : null;
        const baseData   = COUNTRY_DATA[iso] || null;
        const detailData = COUNTRY_POLICY_DETAIL[iso] || null;
        const region     = baseData ? baseData.region : (COUNTRY_DATA[iso] ? COUNTRY_DATA[iso].region : '—');

        /* Header */
        const statusBadge = status
            ? `<span style="display:inline-flex;align-items:center;gap:0.35rem;padding:0.25rem 0.7rem;border-radius:99px;background:${status.color}22;color:${status.color};font-size:0.8rem;font-weight:600;">
                   <span style="width:7px;height:7px;border-radius:50%;background:${status.color};"></span>
                   ${status.label}
               </span>`
            : '';

        const regionTag = region !== '—' ? `<span class="cd-meta-tag">&#127758; ${region}</span>` : '';
        const isoTag    = `<span class="cd-meta-tag" style="font-family:'JetBrains Mono',monospace;">${iso}</span>`;

        const header = `
            <div class="cd-country-header">
                <div class="cd-iso-badge">${iso}</div>
                <div class="cd-header-info">
                    <h2>${name}</h2>
                    ${statusBadge}
                    <div class="cd-header-meta">
                        ${isoTag}
                        ${regionTag}
                        <span class="cd-meta-tag">8 Dimensions &middot; 30 Indicators</span>
                    </div>
                </div>
            </div>`;

        /* Dimensions */
        let dimHtml;
        if (!detailData) {
            dimHtml = `
                <div class="cd-no-data">
                    <h3>Detailed policy data not yet available for ${name}</h3>
                    <p style="font-size:0.85rem;margin-top:0.4rem;">
                        ${status ? `Current regulatory status: <strong style="color:${status.color};">${status.label}</strong>` : 'No regulatory status on record.'}
                        <br>Detailed 8-dimension data will be added in a future update.
                    </p>
                </div>`;
        } else {
            dimHtml = `<div class="cd-dimensions">` +
                DIMENSIONS.map((d, i) => buildDimCard(d, detailData, i < 2)).join('') +
                `</div>`;
        }

        return header + dimHtml;
    }

    /* ── Populate dropdown ── */
    function populateSelect() {
        const sel = document.getElementById('cdSelect');
        if (!sel) return;
        if (typeof COUNTRY_NAMES === 'undefined') {
            console.error('COUNTRY_NAMES not loaded');
            return;
        }
        const sorted = Object.entries(COUNTRY_NAMES).sort((a, b) => a[1].localeCompare(b[1]));
        sorted.forEach(function(entry) {
            var iso = entry[0], name = entry[1];
            var opt = document.createElement('option');
            opt.value = iso;
            opt.textContent = name;
            sel.appendChild(opt);
        });
    }

    /* ── Render country grid (browse all) ── */
    function renderGrid(activeIso) {
        const grid = document.getElementById('cdCountryGrid');
        if (!grid || typeof COUNTRY_POLICY_MAP === 'undefined') return;
        const detail = (typeof COUNTRY_POLICY_DETAIL !== 'undefined') ? COUNTRY_POLICY_DETAIL : {};
        const sorted = Object.entries(COUNTRY_POLICY_MAP).sort(function(a, b) {
            const na = COUNTRY_NAMES[a[0]] || a[0];
            const nb = COUNTRY_NAMES[b[0]] || b[0];
            return na.localeCompare(nb);
        });
        grid.innerHTML = sorted.map(function(entry) {
            const iso = entry[0], statusKey = entry[1];
            const name  = COUNTRY_NAMES[iso] || iso;
            const color = POLICY_STATUS[statusKey] ? POLICY_STATUS[statusKey].color : '#9ca3af';
            const hasDetail = !!detail[iso];
            return `
                <button class="cd-country-btn ${iso === activeIso ? 'active' : ''}"
                        onclick="window._cdSelect('${iso}')"
                        title="${name}${hasDetail ? '' : ' (basic data only)'}">
                    <span class="cd-dot" style="background:${color};"></span>
                    <span>${name}</span>
                    ${hasDetail ? '' : '<span style="opacity:.35;font-size:0.7rem;margin-left:auto;">&#9679;</span>'}
                </button>`;
        }).join('');
    }

    /* ── Show country ── */
    function showCountry(iso) {
        if (!iso) return;
        const detailEl = document.getElementById('cdDetail');
        const sel = document.getElementById('cdSelect');
        if (detailEl) detailEl.innerHTML = renderDetail(iso);
        if (sel) sel.value = iso;
        renderGrid(iso);
        // Scroll to detail
        if (detailEl) detailEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    /* ── Expose for inline onclick ── */
    window._cdSelect = showCountry;

    /* ── Init ── */
    document.addEventListener('DOMContentLoaded', function () {
        populateSelect();
        renderGrid(null);

        const sel = document.getElementById('cdSelect');
        if (sel) sel.addEventListener('change', function () { showCountry(this.value); });

        // Support ?iso= query param
        const params = new URLSearchParams(window.location.search);
        const isoParam = params.get('iso');
        if (isoParam && COUNTRY_NAMES[isoParam]) showCountry(isoParam);
    });

}());
