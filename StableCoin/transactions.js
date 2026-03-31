/**
 * Transactions page — Allium-style interactive volume chart
 * Controls: range buttons, bucket-by, show % of total, show categories
 */

// ── State ──────────────────────────────────────────────────────────────────
let selectedRange = 'all';
let bucketBy      = 'month';
let showPct       = false;
let showCat       = false;
let volumeChart   = null;

// ── Helpers ────────────────────────────────────────────────────────────────
function parseYM(str) {
    const [y, m] = str.split('-').map(Number);
    return new Date(y, m - 1, 1);
}

function formatMonthLabel(str) {
    const d = parseYM(str);
    return d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
}

function formatQLabel(year, q) {
    return `Q${q} '${String(year).slice(2)}`;
}

function fmtVal(v) {
    if (v >= 1000) return (v / 1000).toFixed(2) + 'T';
    if (v >= 1)    return Math.round(v) + 'B';
    return v.toFixed(1) + 'B';
}

// ── Data pipeline ──────────────────────────────────────────────────────────
function getFilteredMonthly() {
    const all = (typeof TRANSACTIONS_MONTHLY !== 'undefined') ? TRANSACTIONS_MONTHLY : [];
    if (selectedRange === 'all') return all;
    const months = parseInt(selectedRange, 10);
    const cutoff = all.length > months ? all.length - months : 0;
    return all.slice(cutoff);
}

function getBucketedData() {
    const monthly = getFilteredMonthly();
    if (bucketBy === 'month') {
        return monthly.map(d => ({
            label: formatMonthLabel(d.month),
            adj:   d.adj,
            unadj: d.unadj
        }));
    }
    // Quarter bucket
    const quarters = {};
    monthly.forEach(d => {
        const date = parseYM(d.month);
        const y = date.getFullYear();
        const q = Math.floor(date.getMonth() / 3) + 1;
        const key = `${y}-Q${q}`;
        if (!quarters[key]) quarters[key] = { label: formatQLabel(y, q), adj: 0, unadj: 0, count: 0 };
        quarters[key].adj   += d.adj;
        quarters[key].unadj += d.unadj;
        quarters[key].count++;
    });
    return Object.values(quarters);
}

function getChartDatasets(bucketed) {
    if (showPct) {
        const totals = bucketed.map(d => d.adj + d.unadj);
        const maxTotal = Math.max(...totals) || 1;
        if (showCat) {
            return [
                {
                    label: 'Adjusted (%)',
                    data: bucketed.map((d, i) => +((d.adj / totals[i]) * 100).toFixed(1)),
                    backgroundColor: '#4f46e5',
                    borderRadius: 2, borderSkipped: false
                },
                {
                    label: 'Unadjusted (%)',
                    data: bucketed.map((d, i) => +((d.unadj / totals[i]) * 100).toFixed(1)),
                    backgroundColor: 'rgba(165,180,252,0.65)',
                    borderRadius: 2, borderSkipped: false
                }
            ];
        }
        return [{
            label: '% of Max',
            data: bucketed.map(d => +((d.adj / maxTotal) * 100).toFixed(1)),
            backgroundColor: '#4f46e5',
            borderRadius: 2, borderSkipped: false
        }];
    }

    if (showCat) {
        return [
            {
                label: 'Adjusted (USD B)',
                data: bucketed.map(d => d.adj),
                backgroundColor: '#4f46e5',
                borderRadius: 2, borderSkipped: false
            },
            {
                label: 'Unadjusted (USD B)',
                data: bucketed.map(d => d.unadj),
                backgroundColor: 'rgba(165,180,252,0.65)',
                borderRadius: 2, borderSkipped: false
            }
        ];
    }

    return [{
        label: 'Adjusted (USD B)',
        data: bucketed.map(d => d.adj),
        backgroundColor: '#4f46e5',
        borderRadius: 2, borderSkipped: false
    }];
}

// ── Chart render / update ──────────────────────────────────────────────────
function renderVolumeChart() {
    const ctx = document.getElementById('volumeChart');
    if (!ctx) return;

    const bucketed = getBucketedData();
    const datasets = getChartDatasets(bucketed);
    const labels   = bucketed.map(d => d.label);

    const yLabel = showPct ? '% of Total' : 'USD Volume';

    const commonOpts = {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 300 },
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    label: function(ctx) {
                        const v = ctx.parsed.y;
                        return showPct ? ` ${v.toFixed(1)}%` : ` ${fmtVal(v)}`;
                    }
                }
            }
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: {
                    font: { size: 11 },
                    color: '#64748b',
                    maxRotation: 45,
                    autoSkip: true,
                    maxTicksLimit: 16
                }
            },
            y: {
                beginAtZero: true,
                grid: { color: 'rgba(0,0,0,0.05)' },
                title: { display: true, text: yLabel, font: { size: 11 }, color: '#64748b' },
                ticks: {
                    font: { size: 11 },
                    color: '#64748b',
                    callback: function(v) {
                        return showPct ? v + '%' : fmtVal(v);
                    }
                }
            }
        }
    };

    if (volumeChart) {
        volumeChart.data.labels = labels;
        volumeChart.data.datasets = datasets;
        volumeChart.options = commonOpts;
        volumeChart.update();
    } else {
        volumeChart = new Chart(ctx, {
            type: 'bar',
            data: { labels, datasets },
            options: commonOpts
        });
    }

    // Show/hide legend
    const legend = document.getElementById('txnLegend');
    if (legend) legend.style.display = showCat ? 'flex' : 'none';
}

// ── Chord Diagram (Regional Gross Flows) ──────────────────────────────────
function drawChordDiagram() {
    if (typeof d3 === 'undefined') return;
    const fd = (typeof REGIONAL_FLOW_DATA !== 'undefined') ? REGIONAL_FLOW_DATA : null;
    if (!fd) return;

    const container = document.getElementById('chordDiagram');
    if (!container) return;

    // Build legend
    const legendEl = document.getElementById('chordLegend');
    if (legendEl) {
        legendEl.innerHTML = fd.regions.map((r, i) =>
            `<span class="chord-legend-item">
                <span class="chord-legend-dot" style="background:${fd.colors[i]};"></span>
                ${r.replace('\n', ' ')}
             </span>`
        ).join('');
    }

    d3.select(container).select('svg').remove();

    const { matrix, regions, colors } = fd;
    const W = 780, H = 720;
    const cx = W / 2, cy = H / 2;
    const outerR = 148, innerR = outerR - 22;

    const svg = d3.select(container)
        .append('svg')
        .attr('viewBox', `0 0 ${W} ${H}`)
        .attr('preserveAspectRatio', 'xMidYMid meet')
        .style('width', '100%')
        .style('max-width', `${W}px`);

    const g = svg.append('g').attr('transform', `translate(${cx},${cy})`);

    // D3 chord layout
    const chord = d3.chord().padAngle(0.045).sortSubgroups(d3.descending);
    const chords = chord(matrix);

    const arc    = d3.arc().innerRadius(innerR).outerRadius(outerR);
    const ribbon = d3.ribbon().radius(innerR - 1);

    // Tooltip div
    let tooltip = d3.select('body').select('.chord-tooltip');
    if (tooltip.empty()) {
        tooltip = d3.select('body').append('div').attr('class', 'chord-tooltip');
    }

    // ── Ribbons (drawn first, behind arcs) ───────────────────────────────
    g.append('g')
        .attr('fill-opacity', 0.68)
        .selectAll('path')
        .data(chords)
        .join('path')
        .attr('d', ribbon)
        .attr('fill', d => colors[d.source.index])
        .attr('stroke', 'rgba(255,255,255,0.5)')
        .attr('stroke-width', 0.5)
        .style('cursor', 'pointer')
        .on('mouseover', function (event, d) {
            d3.select(this).attr('fill-opacity', 1);
            const src = regions[d.source.index].replace('\n', ' ');
            const tgt = regions[d.target.index].replace('\n', ' ');
            tooltip.style('display', 'block')
                .html(`<strong>${src} → ${tgt}</strong><br>${d.source.value.toFixed(2)}B USD`);
        })
        .on('mousemove', function (event) {
            tooltip.style('left', (event.pageX + 14) + 'px').style('top', (event.pageY - 28) + 'px');
        })
        .on('mouseout', function () {
            d3.select(this).attr('fill-opacity', 0.68);
            tooltip.style('display', 'none');
        });

    // ── Arcs + Static Labels ─────────────────────────────────────────────
    const grp = g.append('g').selectAll('g').data(chords.groups).join('g');

    // Pre-compute stats per region
    const regionStats = matrix.map((row, i) => {
        const within  = row[i];
        const outflow = row.reduce((s, v) => s + v, 0) - within;
        const inflow  = matrix.reduce((s, r) => s + r[i], 0) - within;
        return { within, inflow, outflow };
    });

    // Helper: (x, y) for angle + radius (D3 chord: 0 = 12 o'clock, clockwise)
    function xyAt(angle, r) {
        return [Math.sin(angle) * r, -Math.cos(angle) * r];
    }

    // Helper: text-anchor based on angle
    function anchorAt(angle) {
        const s = Math.sin(angle);
        if (Math.abs(s) < 0.15) return 'middle';
        return s > 0 ? 'start' : 'end';
    }

    // Arc paths — still hoverable for ribbon context
    grp.append('path')
        .attr('fill', d => colors[d.index])
        .attr('stroke', '#fff')
        .attr('stroke-width', 1.5)
        .attr('d', arc);

    // ── Per-region labels ─────────────────────────────────────────────────
    const statsR = outerR + 16;   // just outside the arc ring
    const nameR  = outerR + 72;   // further out for bold region name

    grp.each(function (d) {
        const span     = d.endAngle - d.startAngle;
        const midAngle = d.startAngle + span / 2;
        const sel      = d3.select(this);
        const { within, inflow, outflow } = regionStats[d.index];

        // Angle positions for the three stats
        const withinAngle = midAngle;
        const outAngle    = d.startAngle + span * 0.18;
        const inAngle     = d.endAngle   - span * 0.18;

        // Small stats label helper
        function addStat(angle, label, value) {
            const [x, y] = xyAt(angle, statsR);
            const anchor  = anchorAt(angle);
            const txt = sel.append('text')
                .attr('transform', `translate(${x},${y})`)
                .attr('text-anchor', anchor)
                .attr('font-size', '9')
                .attr('fill', '#475569');
            txt.append('tspan').attr('x', 0).attr('dy', '0').text(label);
            txt.append('tspan').attr('x', 0).attr('dy', '1.15em').text(value.toFixed(2));
        }

        addStat(withinAngle, 'within:', within);
        addStat(outAngle,    'out:',    outflow);
        addStat(inAngle,     'in:',     inflow);

        // Bold region name (further out)
        const lines      = regions[d.index].split('\n');
        const [nx, ny]   = xyAt(midAngle, nameR);
        const nameAnchor = anchorAt(midAngle);

        const nameEl = sel.append('text')
            .attr('transform', `translate(${nx},${ny})`)
            .attr('text-anchor', nameAnchor)
            .attr('dominant-baseline', 'central')
            .attr('font-size', '12')
            .attr('font-weight', '700')
            .attr('fill', '#1e293b');

        lines.forEach((line, i) => {
            nameEl.append('tspan')
                .attr('x', 0)
                .attr('dy', i === 0 ? `${-(lines.length - 1) * 0.6}em` : '1.2em')
                .text(line);
        });
    });
}

// ── Flow stats table ───────────────────────────────────────────────────────
function renderFlowTable() {
    const fd    = (typeof REGIONAL_FLOW_DATA !== 'undefined') ? REGIONAL_FLOW_DATA : null;
    const tbody = document.getElementById('flowTableBody');
    if (!tbody || !fd) return;

    tbody.innerHTML = fd.regions.map((region, i) => {
        const within  = fd.matrix[i][i];
        const outflow = fd.matrix[i].reduce((s, v) => s + v, 0) - within;
        const inflow  = fd.matrix.reduce((s, row) => s + row[i], 0) - within;
        const net     = inflow - outflow;
        const netStr  = (net >= 0 ? '+' : '') + net.toFixed(2);
        const netColor= net >= 0 ? 'color:#16a34a' : 'color:#dc2626';
        return `<tr>
            <td><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${fd.colors[i]};margin-right:6px;vertical-align:middle;"></span>${region.replace('\n', ' ')}</td>
            <td>${within.toFixed(2)}</td>
            <td>${inflow.toFixed(2)}</td>
            <td>${outflow.toFixed(2)}</td>
            <td style="${netColor};font-weight:600;">${netStr}</td>
        </tr>`;
    }).join('');
}

// ── Toggle switch helper ───────────────────────────────────────────────────
function initSwitch(id, callback) {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener('click', function () {
        const on = this.getAttribute('data-on') === 'true';
        this.setAttribute('data-on', String(!on));
        this.setAttribute('aria-pressed', String(!on));
        this.classList.toggle('on', !on);
        callback(!on);
    });
}

// ── Init ───────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
    renderVolumeChart();
    drawChordDiagram();
    renderFlowTable();

    // Range buttons
    document.querySelectorAll('.txn-range-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            document.querySelectorAll('.txn-range-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedRange = this.dataset.range;
            renderVolumeChart();
        });
    });

    // Bucket By
    const bucketSel = document.getElementById('bucketBySelect');
    if (bucketSel) {
        bucketSel.addEventListener('change', function () {
            bucketBy = this.value;
            renderVolumeChart();
        });
    }

    // Show % toggle
    initSwitch('showPctToggle', function (on) {
        showPct = on;
        renderVolumeChart();
    });

    // Show Categories toggle
    initSwitch('showCatToggle', function (on) {
        showCat = on;
        renderVolumeChart();
    });
});
