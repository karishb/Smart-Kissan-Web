/**
 * SmartKisan Web Platform - Sensors & Soil Health View
 * IoT Soil Probes, Soil Snapshot Recording & Micro-Climate Hardware Telemetry
 */

const SensorsView = {
  render() {
    return `
      <div class="page-container">
        <!-- View Header -->
        <div class="dashboard-header">
          <div>
            <h1 class="welcome-title">
              <span>📡 IoT Hardware Probes & Soil Telemetry</span>
            </h1>
            <p class="welcome-subtitle">
              Dual-depth soil moisture sensors, root-zone temperature, Soil pH/NPK readings, and connected hardware nodes
            </p>
          </div>

          <div class="header-actions">
            <button type="button" class="btn-primary" id="btn-open-log-soil" style="width: auto;">
              <span>+ Log Soil Reading</span>
            </button>
            <button type="button" class="btn-refresh" id="btn-sync-sensors">
              <span>🔄</span>
              <span>Sync Sensor Nodes</span>
            </button>
          </div>
        </div>

        <!-- Sensor Health Stat Cards -->
        <div class="kpi-grid" style="margin-bottom: 24px;">
          <div class="kpi-card">
            <div class="kpi-icon-box green"><span>📶</span></div>
            <div class="kpi-info">
              <div class="kpi-label">Connected Hardware Nodes</div>
              <div class="kpi-value" id="sens-kpi-nodes">-- / --</div>
              <div class="kpi-subtext highlight-green">LoRa & Cellular Gateway Active</div>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-icon-box blue"><span>💧</span></div>
            <div class="kpi-info">
              <div class="kpi-label">Current Soil Moisture</div>
              <div class="kpi-value" id="sens-kpi-moisture">--%</div>
              <div class="kpi-subtext" id="sens-kpi-moisture-sub">Active crop root zone</div>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-icon-box amber"><span>🌡️</span></div>
            <div class="kpi-info">
              <div class="kpi-label">Soil Temp / pH</div>
              <div class="kpi-value" id="sens-kpi-temp">--°C</div>
              <div class="kpi-subtext" id="sens-kpi-ph">Optimal microbial activity</div>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-icon-box earth"><span>🧪</span></div>
            <div class="kpi-info">
              <div class="kpi-label">NPK Snapshot (kg/ha)</div>
              <div class="kpi-value" id="sens-kpi-npk" style="font-size: 18px;">-- / -- / --</div>
              <div class="kpi-subtext">Latest Soil Health reading</div>
            </div>
          </div>
        </div>

        <!-- Sensor Nodes Grid -->
        <div class="panel-header" style="margin-bottom: 16px;">
          <h2 style="font-size: 18px; font-weight: 700;">Live Sensor Probes & Field Nodes</h2>
          <span class="panel-action">Cloud Synchronized Telemetry</span>
        </div>

        <div class="pumps-grid" id="sensors-cards-grid" style="grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));">
          <!-- Rendered by mount -->
        </div>

        <!-- Log Soil Reading Modal -->
        <div id="modal-log-soil" class="modal-overlay" style="display: none; position: fixed; inset: 0; background: rgba(15, 23, 42, 0.55); z-index: 2000; align-items: center; justify-content: center; padding: 16px;">
          <div class="modal-content" style="max-width: 520px; width: 100%; background: #FFFFFF; border-radius: 14px; padding: 26px; box-shadow: 0 20px 50px rgba(0,0,0,0.25); border: 1px solid var(--border);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
              <h3 style="margin: 0; font-size: 18px;">🧪 Record Soil Health Reading</h3>
              <button type="button" id="btn-close-log-soil" style="background: transparent; border: none; font-size: 18px; cursor: pointer;">✕</button>
            </div>
            <form id="form-log-soil">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Moisture (%)</label>
                  <input type="number" step="0.1" id="soil-in-moisture" class="form-input" placeholder="e.g. 64.5" required />
                </div>
                <div class="form-group">
                  <label class="form-label">Soil pH (0-14)</label>
                  <input type="number" step="0.1" id="soil-in-ph" class="form-input" placeholder="e.g. 6.8" />
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Soil Temp (°C)</label>
                  <input type="number" step="0.1" id="soil-in-temp" class="form-input" placeholder="e.g. 23.5" />
                </div>
                <div class="form-group">
                  <label class="form-label">TDS / EC (ppm)</label>
                  <input type="number" step="1" id="soil-in-tds" class="form-input" placeholder="e.g. 320" />
                </div>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px;">
                <div class="form-group">
                  <label class="form-label">Nitrogen (N)</label>
                  <input type="number" id="soil-in-n" class="form-input" placeholder="320" />
                </div>
                <div class="form-group">
                  <label class="form-label">Phosphorus (P)</label>
                  <input type="number" id="soil-in-p" class="form-input" placeholder="22" />
                </div>
                <div class="form-group">
                  <label class="form-label">Potassium (K)</label>
                  <input type="number" id="soil-in-k" class="form-input" placeholder="185" />
                </div>
              </div>
              <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 8px;">
                <button type="button" class="btn-outline" id="btn-cancel-log-soil" style="width: auto; padding: 9px 16px;">Cancel</button>
                <button type="submit" class="btn-primary" id="btn-submit-log-soil" style="width: auto; padding: 9px 20px;">Save Reading</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
  },

  async mount() {
    await this.loadSensors();
    this.bindSoilModal();

    const syncBtn = document.getElementById('btn-sync-sensors');
    if (syncBtn) {
      syncBtn.addEventListener('click', async () => {
        syncBtn.disabled = true;
        await this.loadSensors();
        syncBtn.disabled = false;
        window.showToast('Sensor nodes and soil moisture probes updated.', 'success');
      });
    }
  },

  bindSoilModal() {
    const openBtn = document.getElementById('btn-open-log-soil');
    const closeBtn = document.getElementById('btn-close-log-soil');
    const cancelBtn = document.getElementById('btn-cancel-log-soil');
    const modal = document.getElementById('modal-log-soil');
    const form = document.getElementById('form-log-soil');

    if (openBtn && modal) openBtn.addEventListener('click', () => { modal.style.display = 'flex'; });
    if (closeBtn && modal) closeBtn.addEventListener('click', () => { modal.style.display = 'none'; });
    if (cancelBtn && modal) cancelBtn.addEventListener('click', () => { modal.style.display = 'none'; });
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('btn-submit-log-soil');
        try {
          btn.disabled = true;
          btn.textContent = 'Saving...';
          const payload = {
            moisture: parseFloat(document.getElementById('soil-in-moisture').value),
            pH: document.getElementById('soil-in-ph').value ? parseFloat(document.getElementById('soil-in-ph').value) : undefined,
            temperature: document.getElementById('soil-in-temp').value ? parseFloat(document.getElementById('soil-in-temp').value) : undefined,
            tds: document.getElementById('soil-in-tds').value ? parseFloat(document.getElementById('soil-in-tds').value) : undefined,
            nitrogen: document.getElementById('soil-in-n').value ? parseFloat(document.getElementById('soil-in-n').value) : undefined,
            phosphorus: document.getElementById('soil-in-p').value ? parseFloat(document.getElementById('soil-in-p').value) : undefined,
            potassium: document.getElementById('soil-in-k').value ? parseFloat(document.getElementById('soil-in-k').value) : undefined
          };
          await API.soil.record(payload);
          window.showToast('Soil health reading saved to farm record!', 'success');
          modal.style.display = 'none';
          form.reset();
          await this.loadSensors();
        } catch (err) {
          window.showToast(`Failed to record reading: ${err.message}`, 'error');
        } finally {
          btn.disabled = false;
          btn.textContent = 'Save Reading';
        }
      });
    }
  },

  async loadSensors() {
    const container = document.getElementById('sensors-cards-grid');
    if (!container) return;

    try {
      const [res, soilRes] = await Promise.all([
        API.sensors.getAll(),
        API.soil ? API.soil.getCurrent().catch(() => ({ soil: null })) : Promise.resolve({ soil: null })
      ]);

      const sensors = res.sensors || res.devices || [];
      const soil = soilRes?.soil || null;

      // Populate KPI cards dynamically
      const onlineCount = sensors.filter(s => (s.status ? s.status === 'online' : s.is_online !== false)).length;
      const nodesEl = document.getElementById('sens-kpi-nodes');
      if (nodesEl) nodesEl.textContent = `${onlineCount} / ${sensors.length} Online`;

      const moistVal = soil?.moisture ?? (sensors.find(s => s.depth_15cm != null)?.depth_15cm);
      const moistEl = document.getElementById('sens-kpi-moisture');
      if (moistEl) moistEl.textContent = moistVal != null ? `${moistVal}%` : '--%';

      const tempVal = soil?.temperature ?? (sensors.find(s => s.soil_temp != null)?.soil_temp);
      const tempEl = document.getElementById('sens-kpi-temp');
      const phEl = document.getElementById('sens-kpi-ph');
      if (tempEl) tempEl.textContent = tempVal != null ? `${tempVal}°C` : '--°C';
      if (phEl) phEl.textContent = soil?.pH != null ? `Soil pH: ${soil.pH}` : 'Root-zone temp';

      const npkEl = document.getElementById('sens-kpi-npk');
      if (npkEl) {
        const n = soil?.nitrogen ?? sensors[0]?.npk?.n;
        const p = soil?.phosphorus ?? sensors[0]?.npk?.p;
        const k = soil?.potassium ?? sensors[0]?.npk?.k;
        npkEl.textContent = (n != null || p != null || k != null)
          ? `${n ?? '--'} / ${p ?? '--'} / ${k ?? '--'}`
          : 'No lab entry';
      }

      if (sensors.length === 0 && !soil) {
        container.innerHTML = `
          <div style="padding: 40px; text-align: center; color: var(--text-muted); grid-column: 1/-1; background: white; border-radius: 12px; border: 1px dashed var(--border);">
            No IoT sensor probes registered yet. Click "+ Log Soil Reading" to save your first soil test or moisture check.
          </div>
        `;
        return;
      }

      const cards = [];
      if (soil) {
        cards.push(`
          <div class="dash-panel" style="margin-bottom: 0; background: #FFFFFF; border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); border: 1px solid var(--primary-100); padding: 22px;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 14px;">
              <div>
                <h3 style="font-size: 16px; font-weight: 700; color: var(--text-main);">🧪 Latest Cloud Soil Snapshot</h3>
                <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">Updated: ${soil.updated_at ? new Date(soil.updated_at).toLocaleString('en-IN') : 'Just now'}</div>
              </div>
              <span style="font-size: 11px; font-weight: 700; color: var(--primary); background: var(--primary-50); padding: 3px 8px; border-radius: 999px;">SYNCED</span>
            </div>
            <div class="pump-telemetry-row" style="grid-template-columns: 1fr 1fr 1fr; gap: 8px; margin-bottom: 10px; background: var(--bg-card-subtle); padding: 10px;">
              <div class="telemetry-item">Moisture<strong>${soil.moisture ?? '--'}%</strong></div>
              <div class="telemetry-item">Soil pH<strong>${soil.pH ?? '--'}</strong></div>
              <div class="telemetry-item">Temp<strong>${soil.temperature ?? '--'}°C</strong></div>
            </div>
            <div style="font-size: 12px; color: var(--text-muted); background: #F8FAFC; padding: 8px 10px; border-radius: var(--radius-sm);">
              NPK: <strong>N: ${soil.nitrogen ?? '--'}</strong> • <strong>P: ${soil.phosphorus ?? '--'}</strong> • <strong>K: ${soil.potassium ?? '--'}</strong> • TDS: <strong>${soil.tds ?? '--'} ppm</strong>
            </div>
          </div>
        `);
      }

      sensors.forEach(node => {
        const hasDepth = node.depth_15cm != null;
        const hasWaterTable = node.water_table_ft != null;
        const isOnline = node.status ? node.status === 'online' : (node.is_online !== false);
        const isOptimal = (node.depth_15cm || 60) >= 55;
        const locationLabel = node.field || node.location || node.type || 'Field Node';

        cards.push(`
          <div class="dash-panel" style="margin-bottom: 0; background: #FFFFFF; border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); border: 1px solid var(--border); padding: 22px;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 14px;">
              <div>
                <h3 style="font-size: 16px; font-weight: 700; color: var(--text-main);">${node.name}</h3>
                <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">📍 ${locationLabel}</div>
              </div>
              <div style="display: flex; align-items: center; gap: 6px;">
                <span class="status-dot ${isOnline ? 'active' : ''}"></span>
                <span style="font-size: 11px; font-weight: 700; color: ${isOnline ? 'var(--success)' : 'var(--text-muted)'}; text-transform: uppercase;">${isOnline ? 'ONLINE' : 'OFFLINE'}</span>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; background: var(--bg-card-subtle); padding: 6px 12px; border-radius: var(--radius-sm); font-size: 12px; margin-bottom: 14px;">
              <span>🔋 Battery: <strong>${node.battery != null ? node.battery + '%' : 'AC/Solar'}</strong></span>
              <span>📶 Signal: <strong>${node.signal_dbm != null ? node.signal_dbm + ' dBm' : (node.imei || 'Connected')}</strong></span>
              <span>⏱️ Sync: <strong>${node.last_sync || (node.updated_at ? new Date(node.updated_at).toLocaleTimeString() : 'Live')}</strong></span>
            </div>

            ${hasDepth ? `
              <div style="margin-bottom: 12px;">
                <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 4px;">
                  <span>Surface Root Zone (15 cm):</span>
                  <strong style="color: ${isOptimal ? 'var(--primary)' : 'var(--warning)'};">${node.depth_15cm}% Moisture</strong>
                </div>
                <div class="progress-bar-bg" style="height: 8px;">
                  <div class="progress-bar-fill ${isOptimal ? 'optimal' : 'low'}" style="width: ${node.depth_15cm}%;"></div>
                </div>
              </div>

              <div style="margin-bottom: 14px;">
                <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 4px;">
                  <span>Sub-Surface Layer (30 cm):</span>
                  <strong>${node.depth_30cm}% Moisture</strong>
                </div>
                <div class="progress-bar-bg" style="height: 8px;">
                  <div class="progress-bar-fill optimal" style="width: ${node.depth_30cm}%;"></div>
                </div>
              </div>

              <div class="pump-telemetry-row" style="grid-template-columns: 1fr 1fr 1fr; gap: 8px; margin-bottom: 8px; background: var(--bg-card-subtle); padding: 8px;">
                <div class="telemetry-item">Soil Temp<strong>${node.soil_temp}°C</strong></div>
                <div class="telemetry-item">Ambient<strong>${node.ambient_temp || 28}°C</strong></div>
                <div class="telemetry-item">Humidity<strong>${node.humidity || 50}%</strong></div>
              </div>

              <div style="font-size: 11px; color: var(--text-muted); margin-top: 8px; background: #F8FAFC; padding: 6px 10px; border-radius: var(--radius-sm);">
                NPK Fertility: <strong>N: ${node.npk?.n || 120}</strong> • <strong>P: ${node.npk?.p || 25}</strong> • <strong>K: ${node.npk?.k || 160} kg/ha</strong>
              </div>
            ` : hasWaterTable ? `
              <div style="background: var(--info-bg); border: 1px solid #BFDBFE; border-radius: var(--radius-md); padding: 16px; text-align: center; margin-bottom: 12px;">
                <div style="font-size: 11px; font-weight: 700; color: #1E40AF; text-transform: uppercase;">Water Table Depth</div>
                <div style="font-size: 26px; font-weight: 800; color: #1E3A8A; margin: 4px 0;">${node.water_table_ft} <span style="font-size: 14px;">Feet</span></div>
                <div style="font-size: 12px; color: #3B82F6;">Sustainable Aquifer Zone</div>
              </div>
              <div class="telemetry-item" style="text-align: center;">
                Borewell Discharge: <strong>${node.flow_sensor_rate} L/min</strong>
              </div>
            ` : `
              <div style="background: var(--bg-card-subtle); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 14px; font-size: 12px; color: var(--text-muted);">
                <div>Device Type: <strong>${node.type || 'Telemetry Node'}</strong></div>
                <div style="margin-top: 4px;">Model / ID: <strong>${node.model || node.id || 'Standard'}</strong></div>
              </div>
            `}
          </div>
        `);
      });

      container.innerHTML = cards.join('');
    } catch (e) {
      console.error(e);
    }
  },

  unmount() {}
};

window.SensorsView = SensorsView;
