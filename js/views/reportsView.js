/**
 * SmartKisan Web Platform - Reports & DSR View
 * Agrarian Water Accounting, Irrigation Audit & Excel Export Engine
 */

const ReportsView = {
  currentDays: 1,
  reportData: null,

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
              <span>📊 Agrarian DSR & Water Resource Audit</span>
            </h1>
            <p class="welcome-subtitle">
              Detailed daily irrigation logs, electrical power analytics, parcel distribution, and audit-ready data export
            </p>
          </div>

          <div class="header-actions">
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
              <div class="kpi-label">Electrical Power Utilized</div>
              <div class="kpi-value" id="rep-kpi-kwh">-- <span style="font-size: 14px; font-weight: 500;">kWh</span></div>
              <div class="kpi-subtext">Calculated from HP rating</div>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-icon-box earth"><span>🌱</span></div>
            <div class="kpi-info">
              <div class="kpi-label">Soil & Crop Health</div>
              <div class="kpi-value" id="rep-kpi-soil">--</div>
              <div class="kpi-subtext" id="rep-kpi-soil-sub">Soil Health Card index</div>
            </div>
          </div>
        </div>

        <!-- Filter Bar -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
          <div style="display: flex; gap: 8px;" id="reports-filter-bar">
            <button type="button" class="map-filter-chip active" data-days="1">Today (${todayLabel})</button>
            <button type="button" class="map-filter-chip" data-days="7">Last 7 Days</button>
            <button type="button" class="map-filter-chip" data-days="30">Month-to-Date</button>
          </div>

          <div style="font-size: 13px; color: var(--text-muted);">
            Report source: <strong id="rep-source-label">SmartKisan Cloud Audit</strong>
          </div>
        </div>

        <!-- Detailed Irrigation Logs Table -->
        <div class="dash-panel" style="padding: 0; overflow: hidden; border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); border: 1px solid var(--border);">
          <div style="padding: 18px 24px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; background: #FFFFFF;">
            <h3 style="font-size: 16px; font-weight: 700;">Pump Runtime & Irrigation Audit Trail</h3>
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
      </div>
    `;
  },

  async mount() {
    await this.loadReports(this.currentDays);

    document.querySelectorAll('#reports-filter-bar .map-filter-chip').forEach(btn => {
      btn.addEventListener('click', async () => {
        document.querySelectorAll('#reports-filter-bar .map-filter-chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentDays = parseInt(btn.getAttribute('data-days'), 10) || 1;
        await this.loadReports(this.currentDays);
      });
    });

    // Export to Excel / CSV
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

    // Print
    const printBtn = document.getElementById('btn-print-dsr');
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        window.print();
      });
    }
  },

  async loadReports(days) {
    try {
      const data = await API.reports.get(days);
      this.reportData = data;

      const gm = data.generalMetrics || {};
      const waterVal = gm.waterConsumption?.value ?? 0;
      const hoursVal = gm.totalRunHours?.value ?? 0;
      const kwhVal = gm.energyUse?.value ?? 0;
      const soilOverall = data.soilCondition?.overall || 'No Readings';
      const pumps = data.pumpRuntime || [];

      const waterEl = document.getElementById('rep-kpi-water');
      if (waterEl) waterEl.innerHTML = `${Number(waterVal).toLocaleString()} <span style="font-size: 14px; font-weight: 500;">Litres</span>`;

      const waterSub = document.getElementById('rep-kpi-water-sub');
      if (waterSub) waterSub.textContent = `Last ${days} day(s) across ${pumps.length} pump(s)`;

      const hoursEl = document.getElementById('rep-kpi-hours');
      if (hoursEl) hoursEl.innerHTML = `${hoursVal} <span style="font-size: 14px; font-weight: 500;">Hours</span>`;

      const kwhEl = document.getElementById('rep-kpi-kwh');
      if (kwhEl) kwhEl.innerHTML = `${kwhVal} <span style="font-size: 14px; font-weight: 500;">kWh</span>`;

      const soilEl = document.getElementById('rep-kpi-soil');
      if (soilEl) soilEl.textContent = soilOverall;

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
            const isOn = p.status === 'on';
            const lastRunText = p.lastRun ? new Date(p.lastRun).toLocaleString('en-IN') : 'No recorded run';
            return `
              <tr style="border-bottom: 1px solid var(--border);">
                <td style="padding: 14px 20px; font-weight: 600;">${p.name || p.pumpId}</td>
                <td style="padding: 14px 16px;">
                  <span class="mode-badge ${isOn ? 'ai' : ''}">${isOn ? 'RUNNING' : 'STANDBY'}</span>
                </td>
                <td style="padding: 14px 16px; font-weight: 700; color: var(--primary);">${p.totalHours ?? 0} hrs</td>
                <td style="padding: 14px 16px; color: var(--text-muted);">${lastRunText}</td>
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
