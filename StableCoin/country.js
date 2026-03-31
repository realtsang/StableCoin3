/**
 * Country Detail Page - Loads data for single country view
 */
document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const iso = params.get('iso');
    if (!iso || !COUNTRY_DATA[iso]) {
        const article = document.getElementById('countryArticle');
        const notFound = document.getElementById('countryNotFound');
        if (article) article.style.display = 'none';
        if (notFound) notFound.style.display = 'block';
        return;
    }
    const d = COUNTRY_DATA[iso];
    const status = POLICY_STATUS[d.status];

    document.getElementById('countryName').textContent = d.name;
    document.getElementById('countryRegion').textContent = d.region;
    document.getElementById('countryAgency').textContent = d.agency;
    const statusEl = document.getElementById('countryStatus');
    statusEl.textContent = status ? status.label : d.status;
    statusEl.className = 'status-badge status-' + d.status;
    document.getElementById('countryYear').textContent = d.effectiveYear;

    // Timeline
    const timeline = POLICY_TIMELINES[iso] || [{ year: d.effectiveYear, event: 'Policy effective' }];
    document.getElementById('policyTimeline').innerHTML = timeline.map(t =>
        `<div class="timeline-item"><span class="timeline-year">${t.year}</span><span class="timeline-event">${t.event}</span></div>`
    ).join('');

    // Policy details
    document.getElementById('detailCapital').textContent = d.capitalReq;
    document.getElementById('detailReserve').textContent = d.reserveReq;
    document.getElementById('detailSegregation').textContent = d.segregation;
    document.getElementById('detailAudit').textContent = d.audit;
    document.getElementById('detailUseScenarios').textContent = d.useScenarios;
    document.getElementById('detailInterest').textContent = d.interestYield;

    // Scope
    document.getElementById('scopeFiat').textContent = d.fiatPegged ? 'Allowed' : 'Not allowed';
    document.getElementById('scopeAsset').textContent = d.assetBacked ? 'Allowed' : 'Not allowed';
    document.getElementById('scopeAlgo').textContent = d.algorithmic ? 'Allowed' : 'Not allowed';

    // Doc links
    const links = [];
    if (d.centralBank) links.push({ label: 'Central Bank', url: d.centralBank });
    document.getElementById('docLinks').innerHTML = links.map(l =>
        `<a href="${l.url}" target="_blank" rel="noopener" class="doc-link">${l.label} →</a>`
    ).join('');
});
