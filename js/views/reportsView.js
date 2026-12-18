/**
 * SmartKisan Web Platform - Reports, Harvest Yield & DSR View
 * Agrarian Water Accounting, Harvest Logging, Irrigation Audit & Excel Export Engine
 */

const ReportsView = {
  currentDays: 1,
  reportData: null,
  harvestsList: [],

  render() {
    const todayLabel = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });

    return `
      <div class="page-container">
        <!-- View Header -->
        <div class="dashboard-header">
          <div>
            <h1 class="welcome-title">
              <span>📊 Agrarian DSR, Harvests &amp; Water Audit</span>
            </h1>
            <p class="welcome-subtitle">
              Detailed daily irrigation logs, electrical power analytics, harvest yield tracking, and audit-ready CSV export
            </p>
          </div>

          <div class="header-actions">
            <button type="button" class="btn-refresh" id="btn-open-log-harvest" style="border-color: var(--primary); color: var(--primary); font-weight: 600;">
              <span>🌾</span>
              <span>+ Log Harvest</span>
            </button>
            <button type="button" class="btn-refresh" id="btn-print-dsr" style="border-color: var(--border);">
              <span>🖨️</span>
              <span>Print / PDF</span>
            </button>
            <button type="button" class="btn-primary" id="btn-export-excel" style="width: auto;">
              <span>📥 Export Excel (CSV)</span>
            </button>
          </div>
        </div>

        <!-- Audit Summary Cards -->
        <div class="kpi-grid" style="margin-bottom: 24px;">
          <div class="kpi-card">
            <div class="kpi-icon-box blue"><span>💧</span></div>
            <div class="kpi-info">
              <div class="kpi-label">Cumulative Water Discharged</div>
              <div class="kpi-value" id="rep-kpi-water">-- <span style="font-size: 14px; font-weight: 500;">Litres</span></div>
              <div class="kpi-subtext" id="rep-kpi-water-sub">Loading telemetry...</div>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-icon-box green"><span>⏱️</span></div>
            <div class="kpi-info">
              <div class="kpi-label">Total Pumping Duration</div>
              <div class="kpi-value" id="rep-kpi-hours">-- <span style="font-size: 14px; font-weight: 500;">Hours</span></div>
              <div class="kpi-subtext" id="rep-kpi-hours-sub">Across registered controllers</div>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-icon-box amber"><span>⚡</span></div>
            <div class="kpi-info">
              <div class="kpi-label">Power &amp; Est. Bill (₹)</div>
              <div class="kpi-value" id="rep-kpi-kwh">-- <span style="font-size: 14px; font-weight: 500;">kWh</span></div>
              <div class="kpi-subtext" id="rep-kpi-bill">Est. Bill: ₹0 @ ₹6.5/kWh</div>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-icon-box earth"><span>🌾</span></div>
            <div class="kpi-info">
              <div class="kpi-label">Soil &amp; Harvest Yield</div>
              <div class="kpi-value" id="rep-kpi-soil">--</div>
              <div class="kpi-subtext" id="rep-kpi-harvest-sub">Soil &amp; harvest summary</div>
            </div>
          </div>
        </div>

        <!-- Filter Bar & Tariff Selector -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
          <div style="display: flex; gap: 8px; flex-wrap: wrap;" id="reports-filter-bar">
            <button type="button" class="map-filter-chip active" data-days="1">Today (${todayLabel})</button>
            <button type="button" class="map-filter-chip" data-days="7">Last 7 Days</button>
            <button type="button" class="map-filter-chip" data-days="30">Monthly (30d)</button>
            <button type="button" class="map-filter-chip" data-days="365">Yearly (365d)</button>
          </div>

          <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap; font-size: 13px; color: var(--text-muted);">
            <label style="display: flex; align-items: center; gap: 6px;">
              Tariff ₹/kWh:
              <input type="number" step="0.5" min="0" id="rep-tariff-input" value="6.5" class="form-input" style="width: 72px; padding: 4px 8px; font-size: 12px;" />
            </label>
            <button type="button" id="btn-export-voltage-csv" class="btn-nav-secondary" style="padding: 6px 12px; font-size: 12px;">⚡ Export 24h Voltage CSV</button>
          </div>
        </div>

        <!-- Detailed Irrigation Logs Table -->
        <div class="dash-panel" style="padding: 0; overflow: hidden; border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); border: 1px solid var(--border); margin-bottom: 24px;">
          <div style="padding: 18px 24px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; background: #FFFFFF;">
            <h3 style="font-size: 16px; font-weight: 700;">Pump Runtime &amp; Irrigation Audit Trail</h3>
            <span class="badge" style="background: var(--primary-50); color: var(--primary); font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: var(--radius-full);">
              Live Farm Telemetry
            </span>
          </div>

          <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 13px;">
              <thead>
                <tr style="background: var(--bg-card-subtle); color: var(--text-muted); font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid var(--border);">
                  <th style="padding: 12px 20px;">Pump Controller</th>
                  <th style="padding: 12px 16px;">Status</th>
                  <th style="padding: 12px 16px;">Cumulative Hours</th>
                  <th style="padding: 12px 16px;">Last Active Run</th>
                </tr>
              </thead>
              <tbody id="reports-table-body" style="background: #FFFFFF;">
                <tr>
                  <td colspan="4" style="padding: 24px; text-align: center; color: var(--text-muted);">
                    Loading irrigation audit logs...
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="padding: 16px 24px; background: var(--bg-card-subtle); display: flex; justify-content: space-between; align-items: center; font-size: 13px;">
            <span id="rep-footer-count">Loading pump records...</span>
            <span><strong id="rep-footer-total">Total Water Pumped: -- Litres</strong></span>
          </div>
        </div>

        <!-- Harvest Yield Records Table -->
        <div class="dash-panel" style="padding: 0; overflow: hidden; border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); border: 1px solid var(--border);">
          <div style="padding: 18px 24px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; background: #FFFFFF;">
            <h3 style="font-size: 16px; font-weight: 700;">🌾 Harvest &amp; Crop Yield Ledger</h3>
            <span class="badge" style="background: #FEF3C7; color: #92400E; font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: var(--radius-full);" id="harvest-count-badge">
              0 Recorded
            </span>
          </div>

          <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 13px;">
              <thead>
                <tr style="background: var(--bg-card-subtle); color: var(--text-muted); font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid var(--border);">
                  <th style="padding: 12px 20px;">Harvest Date</th>
                  <th style="padding: 12px 16px;">Crop / Variety</th>
                  <th style="padding: 12px 16px;">Output Quantity</th>
                  <th style="padding: 12px 16px;">Area / Quality</th>
                  <th style="padding: 12px 16px;">Yield Rate</th>
                </tr>
              </thead>
              <tbody id="harvests-table-body" style="background: #FFFFFF;">
                <tr>
                  <td colspan="5" style="padding: 24px; text-align: center; color: var(--text-muted);">
                    Loading harvest records...
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Log Harvest Modal -->
        <div id="modal-log-harvest" class="modal-overlay" style="display: none; position: fixed; inset: 0; background: rgba(15, 23, 42, 0.55); z-index: 2000; align-items: center; justify-content: center; padding: 16px;">
          <div class="modal-content" style="max-width: 520px; width: 100%; background: #FFFFFF; border-radius: 14px; padding: 26px; box-shadow: 0 20px 50px rgba(0,0,0,0.25); border: 1px solid var(--border);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
              <h3 style="margin: 0; font-size: 18px;">🌾 Log Crop Harvest</h3>
              <button type="button" id="btn-close-log-harvest" style="background: transparent; border: none; font-size: 18px; cursor: pointer;">✕</button>
            </div>
            <form id="form-log-harvest">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Crop Name *</label>
                  <input type="text" id="harv-crop" class="form-input" placeholder="e.g. Wheat" required />
                </div>
                <div class="form-group">
                  <label class="form-label">Harvest Date</label>
                  <input type="date" id="harv-date" class="form-input" value="${new Date().toISOString().slice(0, 10)}" />
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Quantity Harvested *</label>
                  <input type="number" step="0.1" id="harv-qty" class="form-input" placeholder="e.g. 42.5" required />
                </div>
                <div class="form-group">
                  <label class="form-label">Unit</label>
                  <select id="harv-unit" class="form-input" style="padding-left: 12px;">
                    <option value="quintal" selected>Quintal</option>
                    <option value="kg">Kilograms (kg)</option>
                    <option value="tonne">Tonnes</option>
                    <option value="maund">Maund (40 kg)</option>
                  </select>
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Area Harvested (Acres)</label>
                  <input type="number" step="0.1" id="harv-area" class="form-input" placeholder="e.g. 2.5" />
                </div>
                <div class="form-group">
                  <label class="form-label">Expected (Quintals)</label>
                  <input type="number" step="0.1" id="harv-expected" class="form-input" placeholder="Optional target" />
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Crop Quality Grade</label>
                <select id="harv-quality" class="form-input" style="padding-left: 12px;">
                  <option value="premium">Premium Grade A</option>
                  <option value="good" selected>Good Standard</option>
                  <option value="average">Average</option>
                  <option value="poor">Poor / Weather Impacted</option>
                </select>
              </div>
              <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 8px;">
                <button type="button" class="btn-outline" id="btn-cancel-log-harvest" style="width: auto; padding: 9px 16px;">Cancel</button>
                <button type="submit" class="btn-primary" id="btn-submit-log-harvest" style="width: auto; padding: 9px 20px;">Save Harvest</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
  },

  async mount() {
    await this.loadReports(this.currentDays);
    this.bindHarvestModal();

    document.querySelectorAll('#reports-filter-bar .map-filter-chip').forEach(btn => {
      btn.addEventListener('click', async () => {
        document.querySelectorAll('#reports-filter-bar .map-filter-chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentDays = parseInt(btn.getAttribute('data-days'), 10) || 1;
        await this.loadReports(this.currentDays);
      });
    });

    const exportBtn = document.getElementById('btn-export-excel');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const pumps = this.reportData?.pumpRuntime || [];
        const metrics = this.reportData?.generalMetrics || {};
        const rows = [
          ['Pump ID', 'Pump Controller', 'Status', 'Total Run Hours', 'Last Run', 'Period Water (L)', 'Period Energy (kWh)'],
          ...pumps.map(p => [
            p.pumpId || '',
            `"${String(p.name || 'Pump').replace(/"/g, '""')}"`,
            p.status || 'off',
            p.totalHours ?? 0,
            p.lastRun ? new Date(p.lastRun).toLocaleString('en-IN') : 'N/A',
            metrics.waterConsumption?.value ?? 0,
            metrics.energyUse?.value ?? 0
          ])
        ];
        const csvContent = rows.map(e => e.join(',')).join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `SmartKisan_Irrigation_DSR_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        window.showToast('DSR Excel/CSV report downloaded successfully.', 'success');
      });
    }

    const printBtn = document.getElementById('btn-print-dsr');
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        window.print();
      });
    }

    // Live Electricity Tariff Calculator
    const tariffInput = document.getElementById('rep-tariff-input');
    if (tariffInput) {
      tariffInput.addEventListener('change', async () => {
        const rate = Math.max(0, parseFloat(tariffInput.value) || 0);
        try { await API.auth.updateProfile({ tariffPerKwh: rate }); } catch (_) {}
        await this.loadReports(this.currentDays);
      });
    }

    // 24h Voltage Quality CSV Export for Electricity Board Evidence
    document.getElementById('btn-export-voltage-csv')?.addEventListener('click', async () => {
      try {
        const pumpsRes = await API.pumps.getAll();
        const firstPump = (pumpsRes?.pumps || [])[0];
        if (!firstPump) {
          window.showToast('Register a pump first to export voltage quality logs.', 'info');
          return;
        }
        const vRes = await API.pumps.getVoltageLogs(firstPump.id, 24);
        const rows = vRes?.logs || [];
        const csvLines = [
          ['Timestamp', 'Voltage (V)', 'Phase R', 'Phase Y', 'Phase B', 'Frequency (Hz)'].join(','),
          ...(rows.length ? rows.map(r => [r.recorded_at, r.voltage_v ?? '', r.phase_r, r.phase_y, r.phase_b, r.frequency ?? ''].join(',')) : [`${new Date().toISOString()},${firstPump.voltage_v ?? 412},true,true,true,50`])
        ].join('\n');
        const blob = new Blob([csvLines], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `SmartKisan_Voltage_Quality_24h_${new Date().toISOString().slice(0, 10)}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        window.showToast('24h Voltage Quality CSV exported for power board report.', 'success');
      } catch (err) {
        window.showToast(`Voltage export failed: ${err.message}`, 'error');
      }
    });
  },

  bindHarvestModal() {
    const openBtn = document.getElementById('btn-open-log-harvest');
    const closeBtn = document.getElementById('btn-close-log-harvest');
    const cancelBtn = document.getElementById('btn-cancel-log-harvest');
    const modal = document.getElementById('modal-log-harvest');
    const form = document.getElementById('form-log-harvest');

    if (openBtn && modal) openBtn.addEventListener('click', () => { modal.style.display = 'flex'; });
    if (closeBtn && modal) closeBtn.addEventListener('click', () => { modal.style.display = 'none'; });
    if (cancelBtn && modal) cancelBtn.addEventListener('click', () => { modal.style.display = 'none'; });
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('btn-submit-log-harvest');
        try {
          btn.disabled = true;
          btn.textContent = 'Saving...';
          const payload = {
            cropName: document.getElementById('harv-crop').value.trim(),
            harvestedOn: document.getElementById('harv-date').value,
            quantity: parseFloat(document.getElementById('harv-qty').value),
            unit: document.getElementById('harv-unit').value,
            area: document.getElementById('harv-area').value ? parseFloat(document.getElementById('harv-area').value) : undefined,
            areaUnit: 'acre',
            expectedQuintals: document.getElementById('harv-expected').value ? parseFloat(document.getElementById('harv-expected').value) : undefined,
            quality: document.getElementById('harv-quality').value
          };
          await API.harvests.create(payload);
          window.showToast(`Harvest recorded for ${payload.cropName}!`, 'success');
          modal.style.display = 'none';
          form.reset();
          await this.loadReports(this.currentDays);
        } catch (err) {
          window.showToast(`Failed to record harvest: ${err.message}`, 'error');
        } finally {
          btn.disabled = false;
          btn.textContent = 'Save Harvest';
        }
      });
    }
  },

  async loadReports(days) {
    try {
      const [data, harvRes] = await Promise.all([
        API.reports.get(days),
        API.harvests ? API.harvests.getAll().catch(() => ({ harvests: [] })) : Promise.resolve({ harvests: [] })
      ]);
      this.reportData = data;
      this.harvestsList = harvRes?.harvests || [];

      const gm = data.generalMetrics || {};
      const waterVal = gm.waterConsumption?.value ?? 0;
      const hoursVal = gm.totalRunHours?.value ?? 0;
      const kwhVal = gm.energyUse?.value ?? 0;
      const soilOverall = data.soilCondition?.overall || 'No Readings';
      const hp = data.harvestPerformance;
      const pumps = data.pumpRuntime || [];

      const waterEl = document.getElementById('rep-kpi-water');
      if (waterEl) waterEl.innerHTML = `${Number(waterVal).toLocaleString()} <span style="font-size: 14px; font-weight: 500;">Litres</span>`;

      const waterSub = document.getElementById('rep-kpi-water-sub');
      if (waterSub) waterSub.textContent = `Last ${days} day(s) across ${pumps.length} pump(s)`;

      const hoursEl = document.getElementById('rep-kpi-hours');
      if (hoursEl) hoursEl.innerHTML = `${hoursVal} <span style="font-size: 14px; font-weight: 500;">Hours</span>`;

      const kwhEl = document.getElementById('rep-kpi-kwh');
      if (kwhEl) kwhEl.innerHTML = `${kwhVal} <span style="font-size: 14px; font-weight: 500;">kWh</span>`;

      const tariffInput = document.getElementById('rep-tariff-input');
      const tariff = Number(tariffInput?.value ?? data.energyUse?.tariffPerKwh ?? 6.5);
      const estBill = Number((Number(kwhVal) * tariff).toFixed(2));
      const billEl = document.getElementById('rep-kpi-bill');
      if (billEl) billEl.textContent = `Est. Bill: ₹${estBill.toLocaleString()} @ ₹${tariff}/kWh`;

      const soilEl = document.getElementById('rep-kpi-soil');
      if (soilEl) soilEl.textContent = hp?.efficiency != null ? `${hp.efficiency}% Yield` : soilOverall;

      const harvestSub = document.getElementById('rep-kpi-harvest-sub');
      if (harvestSub) {
        harvestSub.textContent = hp
          ? `Soil: ${soilOverall} • ${hp.actualYield} qtl harvested`
          : `Soil: ${soilOverall} • ${this.harvestsList.length} harvest(s)`;
      }

      const tbody = document.getElementById('reports-table-body');
      if (tbody) {
        if (pumps.length === 0) {
          tbody.innerHTML = `
            <tr>
              <td colspan="4" style="padding: 28px; text-align: center; color: var(--text-muted);">
                No pump runtime records found for this farm yet.
              </td>
            </tr>
          `;
        } else {
          tbody.innerHTML = pumps.map(p => {
            const esc = window.escapeHtml || ((v) => String(v ?? ''));
            const isOn = p.status === 'on';
            const lastRunText = p.lastRun ? new Date(p.lastRun).toLocaleString('en-IN') : 'No recorded run';
            return `
              <tr style="border-bottom: 1px solid var(--border);">
                <td style="padding: 14px 20px; font-weight: 600;">${esc(p.name || p.pumpId)}</td>
                <td style="padding: 14px 16px;">
                  <span class="mode-badge ${isOn ? 'ai' : ''}">${isOn ? 'RUNNING' : 'STANDBY'}</span>
                </td>
                <td style="padding: 14px 16px; font-weight: 700; color: var(--primary);">${esc(p.totalHours ?? 0)} hrs</td>
                <td style="padding: 14px 16px; color: var(--text-muted);">${esc(lastRunText)}</td>
              </tr>
            `;
          }).join('');
        }
      }

      const harvBadge = document.getElementById('harvest-count-badge');
      if (harvBadge) harvBadge.textContent = `${this.harvestsList.length} Recorded`;

      const harvBody = document.getElementById('harvests-table-body');
      if (harvBody) {
        if (this.harvestsList.length === 0) {
          harvBody.innerHTML = `
            <tr>
              <td colspan="5" style="padding: 24px; text-align: center; color: var(--text-muted);">
                No crop harvests recorded yet. Click "+ Log Harvest" to track field yield.
              </td>
            </tr>
          `;
        } else {
          harvBody.innerHTML = this.harvestsList.map(h => {
            const esc = window.escapeHtml || ((v) => String(v ?? ''));
            return `
            <tr style="border-bottom: 1px solid var(--border);">
              <td style="padding: 13px 20px; font-weight: 600;">${esc(h.harvested_on || '--')}</td>
              <td style="padding: 13px 16px;">🌱 ${esc(h.crop_name)}${h.variety ? ` (${esc(h.variety)})` : ''}</td>
              <td style="padding: 13px 16px; font-weight: 700; color: var(--primary);">${esc(h.quantity)} ${esc(h.unit || 'qtl')}</td>
              <td style="padding: 13px 16px;">${h.area ? `${esc(h.area)} ${esc(h.area_unit || 'acre')}` : 'N/A'} • ${esc((h.quality || 'good').toUpperCase())}</td>
              <td style="padding: 13px 16px;">${h.yield_per_acre ? `${Number(h.yield_per_acre).toFixed(2)} qtl/acre` : '--'}</td>
            </tr>
          `;
          }).join('');
        }
      }

      const footerCount = document.getElementById('rep-footer-count');
      if (footerCount) footerCount.textContent = `Showing ${pumps.length} registered pump controller(s)`;

      const footerTotal = document.getElementById('rep-footer-total');
      if (footerTotal) footerTotal.textContent = `Total Water Pumped (${days}d): ${Number(waterVal).toLocaleString()} Litres`;
    } catch (err) {
      console.error('Failed to load reports:', err);
      const tbody = document.getElementById('reports-table-body');
      if (tbody) {
        tbody.innerHTML = `
          <tr>
            <td colspan="4" style="padding: 24px; text-align: center; color: var(--danger);">
              Unable to load report metrics: ${err.message}
            </td>
          </tr>
        `;
      }
    }
  },

  unmount() {}
};

window.ReportsView = ReportsView;
