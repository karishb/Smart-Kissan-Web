/**
 * SmartKisan Web Platform - Pumps View
 * Dedicated Smart Pump & Motor Command Center
 */

const PumpsView = {
  onPumpUpdate: null,

  render() {
    return `
      <div class="page-container">
        <!-- View Header -->
        <div class="dashboard-header">
          <div>
            <h1 class="welcome-title">
              <span>🚰 Smart Pumps & Motor Controllers</span>
            </h1>
            <p class="welcome-subtitle">
              Live IoT telemetry, power controls, and real-time operational mode switching
            </p>
          </div>

          <div class="header-actions">
            <button type="button" class="btn-primary" id="btn-open-add-pump" style="width: auto;">
              <span>+ Add New Pump</span>
            </button>
          </div>
        </div>

        <!-- Telemetry Summary Cards -->
        <div class="kpi-grid" style="margin-bottom: 24px;">
          <div class="kpi-card">
            <div class="kpi-icon-box green"><span>⚡</span></div>
            <div class="kpi-info">
              <div class="kpi-label">Active Running Pumps</div>
              <div class="kpi-value" id="pumps-active-stat">-- / --</div>
              <div class="kpi-subtext highlight-green">Live water discharge</div>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-icon-box blue"><span>💧</span></div>
            <div class="kpi-info">
              <div class="kpi-label">Total Flow Rate</div>
              <div class="kpi-value" id="pumps-flow-stat">670 <span style="font-size: 14px; font-weight: 500;">L/min</span></div>
              <div class="kpi-subtext">Active operational capacity</div>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-icon-box amber"><span>⏱️</span></div>
            <div class="kpi-info">
              <div class="kpi-label">Today's Run Time</div>
              <div class="kpi-value">5.2 <span style="font-size: 14px; font-weight: 500;">Hours</span></div>
              <div class="kpi-subtext">Cumulative farm pumping</div>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-icon-box earth"><span>🔌</span></div>
            <div class="kpi-info">
              <div class="kpi-label">Energy Consumed</div>
              <div class="kpi-value">12.4 <span style="font-size: 14px; font-weight: 500;">kWh</span></div>
              <div class="kpi-subtext">Grid & Solar combined</div>
            </div>
          </div>
        </div>

        <!-- Filter Pill Chips -->
        <div style="display: flex; gap: 8px; margin-bottom: 20px; flex-wrap: wrap;">
          <button type="button" class="map-filter-chip active" data-pfilter="all">All Pumps (4)</button>
          <button type="button" class="map-filter-chip" data-pfilter="running">Active Running</button>
          <button type="button" class="map-filter-chip" data-pfilter="standby">Standby</button>
          <button type="button" class="map-filter-chip" data-pfilter="solar">Solar Powered</button>
          <button type="button" class="map-filter-chip" data-pfilter="submersible">Submersible</button>
        </div>

        <!-- Detailed Pumps Grid -->
        <div class="pumps-grid" id="pumps-full-grid" style="grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); margin-bottom: 24px;">
          <div style="padding: 40px; text-align: center; color: var(--text-muted); grid-column: 1/-1;">
            Loading pump hardware controllers...
          </div>
        </div>

        <!-- P1 Pump Groups & Offline SMS Fallback Row -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 20px; margin-bottom: 24px;">
          <div class="dash-panel" style="padding: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <h3 style="margin: 0; font-size: 16px;">🔗 Pump Groups (Batch Control)</h3>
              <button type="button" class="btn-nav-secondary" id="btn-open-add-group" style="padding: 6px 12px; font-size: 12px;">+ New Group</button>
            </div>
            <div id="pump-groups-list" style="display: flex; flex-direction: column; gap: 10px;">
              <div style="color: var(--text-muted); font-size: 13px;">Loading pump groups...</div>
            </div>
          </div>

          <div class="dash-panel" style="padding: 20px;">
            <h3 style="margin: 0 0 8px; font-size: 16px;">📱 Offline SMS / IVR Pump Command</h3>
            <p style="margin: 0 0 12px; font-size: 12px; color: var(--text-muted);">
              Simulate or dispatch low-bandwidth GSM SMS commands (<code>ON</code>, <code>OFF</code>, <code>STATUS</code>) for areas without 4G/5G data.
            </p>
            <form id="form-sms-command" style="display: flex; gap: 8px; flex-wrap: wrap;">
              <select id="sms-pump-select" class="form-input" style="flex: 1; min-width: 140px; padding-left: 10px;"></select>
              <select id="sms-cmd-select" class="form-input" style="width: 110px; padding-left: 10px;">
                <option value="ON">SMS ON</option>
                <option value="OFF">SMS OFF</option>
                <option value="STATUS">STATUS</option>
              </select>
              <button type="submit" class="btn-primary" style="width: auto; padding: 8px 16px;">Send SMS</button>
            </form>
            <div id="sms-reply-box" style="margin-top: 10px; font-size: 12px; color: var(--primary); font-weight: 600;"></div>
          </div>
        </div>

        <!-- Modal: Add New Pump -->
        <div class="modal-backdrop" id="modal-add-pump" style="display: none;">
          <div class="modal-card">
            <div class="modal-header">
              <h3>Connect New Smart Pump Controller</h3>
              <button type="button" class="btn-close-modal" id="btn-close-add-pump">✕</button>
            </div>
            <form id="form-add-pump" style="padding: 24px;">
              <div class="form-group">
                <label class="form-label">Pump / Motor Name</label>
                <input type="text" class="form-input" id="add-pump-name" placeholder="e.g. Tubewell 5 (East Farm)" required />
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                <div class="form-group">
                  <label class="form-label">Motor Type</label>
                  <select class="form-input" id="add-pump-type">
                    <option value="submersible">Submersible</option>
                    <option value="solar">Solar DC Pump</option>
                    <option value="monoblock">Monoblock</option>
                    <option value="centrifugal">Centrifugal Drip</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Power Rating (HP)</label>
                  <input type="number" step="0.5" class="form-input" id="add-pump-hp" value="5.0" required />
                </div>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                <div class="form-group">
                  <label class="form-label">Discharge Flow Rate (L/min)</label>
                  <input type="number" class="form-input" id="add-pump-flow" value="350" required />
                </div>
                <div class="form-group">
                  <label class="form-label">Parcel / Location</label>
                  <input type="text" class="form-input" id="add-pump-location" placeholder="e.g. North Parcel A" required />
                </div>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                <div class="form-group">
                  <label class="form-label">Min Safe Voltage (V)</label>
                  <input type="number" class="form-input" id="add-pump-min-v" value="380" required />
                </div>
                <div class="form-group">
                  <label class="form-label">Max Safe Voltage (V)</label>
                  <input type="number" class="form-input" id="add-pump-max-v" value="440" required />
                </div>
              </div>
              <div style="display: flex; gap: 12px; justify-content: flex-end; margin-top: 10px;">
                <button type="button" class="btn-outline" style="width: auto; padding: 10px 18px;" onclick="document.getElementById('modal-add-pump').style.display='none'">Cancel</button>
                <button type="submit" class="btn-primary" style="width: auto; padding: 10px 22px;">Register Pump</button>
              </div>
            </form>
          </div>
        </div>

        <!-- Modal: Power-Cut-Resilient Pump Timer -->
        <div class="modal-backdrop" id="modal-pump-timer" style="display: none;">
          <div class="modal-card" style="max-width: 440px;">
            <div class="modal-header">
              <h3 id="timer-modal-title">⏱️ Set Power-Cut Safe Timer</h3>
              <button type="button" class="btn-close-modal" id="btn-close-timer-modal">✕</button>
            </div>
            <form id="form-pump-timer" style="padding: 22px;">
              <input type="hidden" id="timer-pump-id" />
              <p style="font-size: 13px; color: var(--text-muted); margin-top: 0;">
                If electricity fails mid-run (e.g., after 10 min of a 30 min timer), the timer pauses automatically and finishes the remaining 20 min once power stabilizes.
              </p>
              <div style="display: flex; gap: 8px; margin-bottom: 14px; flex-wrap: wrap;">
                <button type="button" class="map-filter-chip btn-timer-preset" data-mins="15">15 Mins</button>
                <button type="button" class="map-filter-chip btn-timer-preset active" data-mins="30">30 Mins</button>
                <button type="button" class="map-filter-chip btn-timer-preset" data-mins="60">1 Hour</button>
                <button type="button" class="map-filter-chip btn-timer-preset" data-mins="120">2 Hours</button>
              </div>
              <div class="form-group">
                <label class="form-label">Run Duration (Minutes)</label>
                <input type="number" min="1" max="1440" id="timer-duration-mins" class="form-input" value="30" required />
              </div>
              <label style="display: flex; align-items: center; gap: 8px; font-size: 13px; margin-bottom: 18px; cursor: pointer;">
                <input type="checkbox" id="timer-resume-check" checked />
                <span>Auto-resume remaining minutes after rural power cut</span>
              </label>
              <div style="display: flex; gap: 10px; justify-content: flex-end;">
                <button type="button" class="btn-outline" id="btn-cancel-timer-modal" style="width: auto; padding: 9px 16px;">Cancel</button>
                <button type="submit" class="btn-primary" style="width: auto; padding: 9px 20px;">Start Safe Timer</button>
              </div>
            </form>
          </div>
        </div>

        <!-- Modal: P1 Cyclic Timer (e.g. 20m ON / 40m OFF) -->
        <div class="modal-backdrop" id="modal-pump-cyclic" style="display: none;">
          <div class="modal-card" style="max-width: 420px;">
            <div class="modal-header">
              <h3 id="cyclic-modal-title">🔄 Set Cyclic Interval Timer</h3>
              <button type="button" class="btn-close-modal" id="btn-close-cyclic-modal">✕</button>
            </div>
            <form id="form-pump-cyclic" style="padding: 22px;">
              <input type="hidden" id="cyclic-pump-id" />
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Run ON (Minutes)</label>
                  <input type="number" min="1" max="360" id="cyclic-on-mins" class="form-input" value="20" required />
                </div>
                <div class="form-group">
                  <label class="form-label">Rest OFF (Minutes)</label>
                  <input type="number" min="1" max="720" id="cyclic-off-mins" class="form-input" value="40" required />
                </div>
              </div>
              <div style="display: flex; gap: 10px; justify-content: flex-end;">
                <button type="button" class="btn-outline" id="btn-cancel-cyclic-modal" style="width: auto; padding: 9px 16px;">Cancel</button>
                <button type="submit" class="btn-primary" style="width: auto; padding: 9px 20px;">Start Cyclic Loop</button>
              </div>
            </form>
          </div>
        </div>

        <!-- Modal: P1 Water-Reach Level & Geofence Quick Config -->
        <div class="modal-backdrop" id="modal-pump-p1" style="display: none;">
          <div class="modal-card" style="max-width: 440px;">
            <div class="modal-header">
              <h3 id="p1-modal-title">🌊 Water Reach &amp; 50m Geofence</h3>
              <button type="button" class="btn-close-modal" id="btn-close-p1-modal">✕</button>
            </div>
            <form id="form-pump-p1" style="padding: 22px;">
              <input type="hidden" id="p1-pump-id" />
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Water Reached (%)</label>
                  <input type="number" min="0" max="100" id="p1-water-cur" class="form-input" value="40" />
                </div>
                <div class="form-group">
                  <label class="form-label">Auto-Stop Target (%)</label>
                  <input type="number" min="10" max="100" id="p1-water-target" class="form-input" value="100" />
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Geofence Home Lat</label>
                  <input type="number" step="0.000001" id="p1-geo-lat" class="form-input" value="30.9010" />
                </div>
                <div class="form-group">
                  <label class="form-label">Geofence Home Lng</label>
                  <input type="number" step="0.000001" id="p1-geo-lng" class="form-input" value="75.8573" />
                </div>
              </div>
              <div style="display: flex; gap: 8px; justify-content: flex-end; flex-wrap: wrap;">
                <button type="button" id="btn-p1-unlock-geo" class="btn-outline" style="width: auto; padding: 8px 12px;">🔓 Unlock Geofence</button>
                <button type="submit" class="btn-primary" style="width: auto; padding: 8px 16px;">Save Water &amp; Geofence</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
  },

  async mount() {
    await this.loadPumps();
    await this.loadGroups();
    this.bindModals();

    this.onPumpUpdate = () => {
      this.loadPumps();
    };
    window.addEventListener('pump-status-updated', this.onPumpUpdate);
  },

  async loadPumps(filter = 'all') {
    const container = document.getElementById('pumps-full-grid');
    if (!container) return;

    try {
      const res = await API.pumps.getAll();
      let pumps = res.pumps || [];

      // Update Top Stats
      const runningCount = pumps.filter(p => p.status === 'on').length;
      const statEl = document.getElementById('pumps-active-stat');
      if (statEl) statEl.textContent = `${runningCount} / ${pumps.length}`;

      // Filter handling
      if (filter === 'running') pumps = pumps.filter(p => p.status === 'on');
      if (filter === 'standby') pumps = pumps.filter(p => p.status !== 'on');
      if (filter === 'solar') pumps = pumps.filter(p => p.type === 'solar');
      if (filter === 'submersible') pumps = pumps.filter(p => p.type === 'submersible');

      if (pumps.length === 0) {
        container.innerHTML = `
          <div style="padding: 40px; text-align: center; color: var(--text-muted); grid-column: 1/-1; background: white; border-radius: 12px; border: 1px dashed var(--border);">
            No pumps match the selected filter.
          </div>
        `;
        return;
      }

      container.innerHTML = pumps.map(pump => {
        const esc = window.escapeHtml || ((v) => String(v ?? ''));
        const isRunning = pump.status === 'on';
        const modes = ['manual', 'auto', 'timer', 'schedule', 'sensor', 'ai'];
        const currentMode = (pump.mode || 'manual').toLowerCase();
        const powerOk = pump.power_available !== false;
        const singlePh = pump.single_phasing === true;
        const voltVal = pump.voltage_v != null ? `${pump.voltage_v}V` : 'Normal';
        const pR = pump.phase_r !== false && powerOk;
        const pY = pump.phase_y !== false && powerOk;
        const pB = pump.phase_b !== false && powerOk;
        const tStatus = pump.timer_status || 'idle';
        const tRemSec = Number(pump.timer_remaining_sec || 0);
        const tRemMins = Math.ceil(tRemSec / 60);
        const svcHrs = Math.max(0, Number(((Number(pump.total_run_time_sec || 0) / 3600) - Number(pump.last_service_hours || 0)).toFixed(1)));
        const svcInterval = Number(pump.service_interval_hours || 500);
        const svcDue = svcHrs >= svcInterval;
        const cyclicActive = pump.cyclic_active === true;
        const wrPct = Number(pump.water_reach_current_pct || 0);
        const geoLocked = pump.geofence_locked === true;

        return `
          <div class="pump-card ${isRunning ? 'running' : ''}" style="background: #FFFFFF; border: 1px solid ${!powerOk || singlePh ? '#FCA5A5' : 'var(--border)'}; box-shadow: var(--shadow-sm); border-radius: var(--radius-lg); padding: 22px;">
            <div class="pump-card-header" style="margin-bottom: 10px;">
              <div>
                <div class="pump-name" style="font-size: 17px;">${esc(pump.name)}</div>
                <div class="pump-field" style="margin-top: 3px;">📍 ${esc(pump.location || 'Main Parcel')}</div>
              </div>
              <div class="pump-status-indicator">
                <span class="status-dot ${isRunning ? 'active' : ''}"></span>
                <span style="font-size: 13px; font-weight: 600;">${isRunning ? 'Running' : 'Standby'}</span>
              </div>
            </div>

            <!-- Electrical Health & 3-Phase Safety Strip -->
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; padding: 8px 10px; border-radius: 8px; margin-bottom: 12px; background: ${!powerOk || singlePh ? '#FEF2F2' : '#F0FDF4'}; border: 1px solid ${!powerOk || singlePh ? '#FECACA' : '#BBF7D0'}; font-size: 11px;">
              <span style="font-weight: 700; color: ${!powerOk || singlePh ? '#991B1B' : '#166534'};">
                ${!powerOk ? '🔌 Power Cut' : (singlePh ? '⚠️ Single Phasing' : `⚡ Power OK (${esc(voltVal)})`)}
              </span>
              <div style="display: flex; gap: 4px; font-weight: 700;">
                <span style="padding: 2px 6px; border-radius: 4px; background: ${pR ? '#DCFCE7' : '#FEE2E2'}; color: ${pR ? '#166534' : '#991B1B'};">R</span>
                <span style="padding: 2px 6px; border-radius: 4px; background: ${pY ? '#DCFCE7' : '#FEE2E2'}; color: ${pY ? '#166534' : '#991B1B'};">Y</span>
                <span style="padding: 2px 6px; border-radius: 4px; background: ${pB ? '#DCFCE7' : '#FEE2E2'}; color: ${pB ? '#166534' : '#991B1B'};">B</span>
              </div>
            </div>

            ${(tStatus === 'running' || tStatus === 'paused_power_cut') && tRemSec > 0 ? `
              <div style="background: ${tStatus === 'paused_power_cut' ? '#FEF3C7' : '#EFF6FF'}; border: 1px solid ${tStatus === 'paused_power_cut' ? '#FDE68A' : '#BFDBFE'}; padding: 7px 12px; border-radius: var(--radius-sm); font-size: 12px; color: ${tStatus === 'paused_power_cut' ? '#92400E' : '#1E40AF'}; margin-bottom: 12px; display: flex; align-items: center; justify-content: space-between;">
                <span>${tStatus === 'paused_power_cut' ? `⏸️ Power Cut: <strong>${tRemMins}m</strong> saved (auto-resumes)` : `⏱️ Timer Active: <strong>${tRemMins}m</strong> left`}</span>
                <button type="button" class="btn-cancel-pump-timer" data-pump-id="${esc(pump.id)}" style="background: transparent; border: none; color: #DC2626; font-weight: 700; cursor: pointer; font-size: 11px;">Cancel</button>
              </div>
            ` : ''}

            ${cyclicActive ? `
              <div style="background: #F5F3FF; border: 1px solid #DDD6FE; padding: 7px 12px; border-radius: var(--radius-sm); font-size: 12px; color: #5B21B6; margin-bottom: 12px; display: flex; align-items: center; justify-content: space-between;">
                <span>🔄 Cyclic Loop: <strong>${pump.cycle_on_mins || 20}m ON / ${pump.cycle_off_mins || 40}m OFF</strong> (${esc((pump.cyclic_phase || 'on').toUpperCase())})</span>
                <button type="button" class="btn-stop-cyclic" data-pump-id="${esc(pump.id)}" style="background: transparent; border: none; color: #DC2626; font-weight: 700; cursor: pointer; font-size: 11px;">Stop</button>
              </div>
            ` : ''}

            <!-- P1 Maintenance, Water Reach & Geofence Badges -->
            <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 12px; font-size: 11px;">
              <button type="button" class="btn-reset-service" data-pump-id="${esc(pump.id)}" title="Click to mark motor serviced" style="padding: 4px 8px; border-radius: 6px; border: 1px solid ${svcDue ? '#FCA5A5' : 'var(--border)'}; background: ${svcDue ? '#FEF2F2' : '#F8FAFC'}; color: ${svcDue ? '#B91C1C' : '#334155'}; cursor: pointer; font-weight: 600;">
                🛠️ Service: ${svcHrs}/${svcInterval}h ${svcDue ? '(DUE)' : ''}
              </button>
              <button type="button" class="btn-open-p1-modal" data-pump-id="${esc(pump.id)}" data-pump-name="${esc(pump.name)}" style="padding: 4px 8px; border-radius: 6px; border: 1px solid ${geoLocked ? '#FCA5A5' : 'var(--border)'}; background: ${geoLocked ? '#FEF2F2' : '#F8FAFC'}; color: ${geoLocked ? '#B91C1C' : '#334155'}; cursor: pointer; font-weight: 600;">
                🌊 Reach: ${wrPct}% • ${geoLocked ? '🔒 Geo-Locked' : '📍 50m Geo'}
              </button>
            </div>

            <!-- Operating Mode Selector -->
            <div style="margin-bottom: 16px;">
              <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: 6px;">
                Operating Mode
              </div>
              <div class="mode-chips-container" style="display: flex; gap: 6px; flex-wrap: wrap;">
                ${modes.map(m => `
                  <button 
                    type="button" 
                    class="btn-mode-chip ${currentMode === m ? 'active' : ''}"
                    data-pump-id="${pump.id}"
                    data-mode="${m}"
                  >
                    ${m.toUpperCase()}
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Telemetry Matrix -->
            <div class="pump-telemetry-row" style="grid-template-columns: 1fr 1fr 1fr; gap: 8px; margin-bottom: 16px; background: var(--bg-card-subtle); padding: 10px;">
              <div class="telemetry-item">
                Rating
                <strong>${pump.power_rating || '5.0'} HP</strong>
              </div>
              <div class="telemetry-item">
                Discharge
                <strong>${pump.flow_rate || '350'} L/m</strong>
              </div>
              <div class="telemetry-item">
                Today Litres
                <strong>${(pump.today_litres || 2450).toLocaleString()} L</strong>
              </div>
            </div>

            ${pump.schedule_time ? `
              <div style="background: var(--warning-bg); border: 1px solid #FDE68A; padding: 6px 12px; border-radius: var(--radius-sm); font-size: 12px; color: #92400E; margin-bottom: 16px; display: flex; align-items: center; justify-content: space-between;">
                <span>⏱️ Scheduled: <strong>${pump.schedule_time}</strong></span>
                <a href="#/schedules" style="font-weight: 600; font-size: 11px;">Edit</a>
              </div>
            ` : ''}

            <!-- Card Actions -->
            <div class="pump-card-footer" style="padding-top: 10px; border-top: 1px solid var(--border); display: flex; gap: 8px; align-items: center; justify-content: space-between; flex-wrap: wrap;">
              <div style="display: flex; gap: 6px; align-items: center; flex-wrap: wrap;">
                <a href="#/schedules" class="btn-nav-secondary" style="padding: 8px 11px; text-decoration: none; font-size: 12px;">
                  📅 Schedule
                </a>
                <button
                  type="button"
                  class="btn-nav-secondary btn-open-timer"
                  data-pump-id="${esc(pump.id)}"
                  data-pump-name="${esc(pump.name)}"
                  style="padding: 8px 11px; font-size: 12px;"
                >
                  ⏱️ Timer
                </button>
                <button
                  type="button"
                  class="btn-nav-secondary btn-open-cyclic"
                  data-pump-id="${esc(pump.id)}"
                  data-pump-name="${esc(pump.name)}"
                  style="padding: 8px 11px; font-size: 12px;"
                >
                  🔄 Cyclic
                </button>
                <button
                  type="button"
                  class="btn-nav-secondary btn-delete-pump"
                  data-pump-id="${esc(pump.id)}"
                  data-pump-name="${esc(pump.name)}"
                  title="Remove Pump"
                  style="padding: 8px 10px; color: #DC2626; border-color: #FECACA; background: #FEF2F2;"
                >
                  🗑️
                </button>
              </div>

              <button 
                type="button" 
                class="btn-toggle-pump ${isRunning ? 'turn-off' : 'turn-on'}"
                data-id="${pump.id}"
                data-next-action="${isRunning ? 'off' : 'on'}"
                style="padding: 9px 20px; font-size: 13px;"
              >
                <span>${isRunning ? 'Turn Off' : 'Turn On'}</span>
              </button>
            </div>
          </div>
        `;
      }).join('');

      // Bind Pump Toggle Buttons
      container.querySelectorAll('.btn-toggle-pump').forEach(btn => {
        btn.addEventListener('click', async () => {
          const pumpId = btn.getAttribute('data-id');
          const nextAction = btn.getAttribute('data-next-action');
          btn.disabled = true;
          btn.textContent = 'Updating...';

          try {
            if (window.SmartKisanSocket && typeof window.SmartKisanSocket.sendPumpCommand === 'function') {
              await window.SmartKisanSocket.sendPumpCommand(pumpId, nextAction);
            } else {
              await API.pumps.control(pumpId, nextAction);
            }
            window.showToast(`Pump switched ${nextAction.toUpperCase()}`, 'success');
            await this.loadPumps(filter);
          } catch (err) {
            window.showToast(`Error: ${err.message}`, 'error');
          }
        });
      });

      // Bind Mode Switcher Chips
      container.querySelectorAll('.btn-mode-chip').forEach(chip => {
        chip.addEventListener('click', async () => {
          const pumpId = chip.getAttribute('data-pump-id');
          const mode = chip.getAttribute('data-mode');

          try {
            await API.pumps.setMode(pumpId, mode);
            window.showToast(`Operating mode updated to ${mode.toUpperCase()}`, 'info');
            await this.loadPumps(filter);
          } catch (err) {
            window.showToast(`Failed to update mode: ${err.message}`, 'error');
          }
        });
      });

      // Hydrate SMS pump selector
      const smsSel = document.getElementById('sms-pump-select');
      if (smsSel) {
        const esc = window.escapeHtml || ((v) => String(v ?? ''));
        smsSel.innerHTML = pumps.map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('');
      }

      // Bind Open Timer, Cyclic, Service Reset & P1 Modals
      container.querySelectorAll('.btn-open-cyclic').forEach(btn => {
        btn.addEventListener('click', () => {
          const modal = document.getElementById('modal-pump-cyclic');
          const idInput = document.getElementById('cyclic-pump-id');
          if (idInput) idInput.value = btn.getAttribute('data-pump-id');
          if (modal) modal.style.display = 'flex';
        });
      });

      container.querySelectorAll('.btn-stop-cyclic').forEach(btn => {
        btn.addEventListener('click', async () => {
          try {
            await API.pumps.stopCyclic(btn.getAttribute('data-pump-id'));
            window.showToast('Cyclic timer stopped', 'info');
            await this.loadPumps(filter);
          } catch (err) {
            window.showToast(`Error: ${err.message}`, 'error');
          }
        });
      });

      container.querySelectorAll('.btn-reset-service').forEach(btn => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-pump-id');
          if (!window.confirm('Mark 500h motor maintenance/greasing completed and reset service counter?')) return;
          try {
            await API.pumps.resetService(id);
            window.showToast('500h service log reset!', 'success');
            await this.loadPumps(filter);
          } catch (err) {
            window.showToast(`Error: ${err.message}`, 'error');
          }
        });
      });

      container.querySelectorAll('.btn-open-p1-modal').forEach(btn => {
        btn.addEventListener('click', () => {
          const modal = document.getElementById('modal-pump-p1');
          const idInput = document.getElementById('p1-pump-id');
          if (idInput) idInput.value = btn.getAttribute('data-pump-id');
          if (modal) modal.style.display = 'flex';
        });
      });

      // Bind Open Timer & Cancel Timer Buttons
      container.querySelectorAll('.btn-open-timer').forEach(btn => {
        btn.addEventListener('click', () => {
          const modal = document.getElementById('modal-pump-timer');
          const idInput = document.getElementById('timer-pump-id');
          const title = document.getElementById('timer-modal-title');
          if (idInput) idInput.value = btn.getAttribute('data-pump-id');
          if (title) title.textContent = `⏱️ Safe Timer — ${btn.getAttribute('data-pump-name') || 'Pump'}`;
          if (modal) modal.style.display = 'flex';
        });
      });

      container.querySelectorAll('.btn-cancel-pump-timer').forEach(btn => {
        btn.addEventListener('click', async () => {
          const pumpId = btn.getAttribute('data-pump-id');
          try {
            await API.pumps.cancelTimer(pumpId);
            window.showToast('Timer cancelled and pump turned off.', 'info');
            await this.loadPumps(filter);
          } catch (err) {
            window.showToast(`Failed to cancel timer: ${err.message}`, 'error');
          }
        });
      });

      // Bind Delete Pump Buttons
      container.querySelectorAll('.btn-delete-pump').forEach(btn => {
        btn.addEventListener('click', async () => {
          const pumpId = btn.getAttribute('data-pump-id');
          const pumpName = btn.getAttribute('data-pump-name') || 'this pump';
          if (!window.confirm(`Remove pump "${pumpName}"?`)) return;
          btn.disabled = true;
          try {
            await API.pumps.remove(pumpId);
            window.showToast(`Pump "${pumpName}" removed`, 'success');
            await this.loadPumps(filter);
          } catch (err) {
            btn.disabled = false;
            window.showToast(`Failed to remove pump: ${err.message}`, 'error');
          }
        });
      });

      // Bind Filters
      document.querySelectorAll('[data-pfilter]').forEach(chip => {
        chip.addEventListener('click', () => {
          document.querySelectorAll('[data-pfilter]').forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          this.loadPumps(chip.getAttribute('data-pfilter'));
        });
      });

    } catch (e) {
      console.error(e);
    }
  },

  bindModals() {
    const openBtn = document.getElementById('btn-open-add-pump');
    const closeBtn = document.getElementById('btn-close-add-pump');
    const modal = document.getElementById('modal-add-pump');
    const form = document.getElementById('form-add-pump');

    if (openBtn && modal) {
      openBtn.addEventListener('click', () => { modal.style.display = 'flex'; });
    }
    if (closeBtn && modal) {
      closeBtn.addEventListener('click', () => { modal.style.display = 'none'; });
    }

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('add-pump-name').value.trim();
        const type = document.getElementById('add-pump-type').value;
        const hp = document.getElementById('add-pump-hp').value;
        const flow = document.getElementById('add-pump-flow').value;
        const location = document.getElementById('add-pump-location').value.trim();
        const minSafeVoltage = Number(document.getElementById('add-pump-min-v')?.value || 380);
        const maxSafeVoltage = Number(document.getElementById('add-pump-max-v')?.value || 440);

        try {
          await API.pumps.addPump({
            name,
            type,
            powerRating: hp,
            flowRate: flow,
            location,
            minSafeVoltage,
            maxSafeVoltage,
            mode: 'manual'
          });
          window.showToast(`Pump "${name}" added successfully!`, 'success');
          modal.style.display = 'none';
          form.reset();
          await this.loadPumps();
        } catch (err) {
          window.showToast(`Failed to add pump: ${err.message}`, 'error');
        }
      });
    }

    // Bind Power-Cut-Resilient Timer Modal
    const timerModal = document.getElementById('modal-pump-timer');
    const closeTimerBtn = document.getElementById('btn-close-timer-modal');
    const cancelTimerBtn = document.getElementById('btn-cancel-timer-modal');
    const timerForm = document.getElementById('form-pump-timer');

    if (closeTimerBtn && timerModal) closeTimerBtn.addEventListener('click', () => { timerModal.style.display = 'none'; });
    if (cancelTimerBtn && timerModal) cancelTimerBtn.addEventListener('click', () => { timerModal.style.display = 'none'; });

    document.querySelectorAll('.btn-timer-preset').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.btn-timer-preset').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        const minsInput = document.getElementById('timer-duration-mins');
        if (minsInput) minsInput.value = chip.getAttribute('data-mins');
      });
    });

    if (timerForm) {
      timerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const pumpId = document.getElementById('timer-pump-id')?.value;
        const mins = Number(document.getElementById('timer-duration-mins')?.value || 30);
        const resume = document.getElementById('timer-resume-check')?.checked !== false;
        try {
          await API.pumps.startTimer(pumpId, Math.round(mins * 60), resume);
          window.showToast(`Safe timer started for ${mins} min${resume ? ' (auto-resumes after power cut)' : ''}`, 'success');
          if (timerModal) timerModal.style.display = 'none';
          await this.loadPumps();
        } catch (err) {
          window.showToast(`Cannot start timer: ${err.message}`, 'error');
        }
      });
    }

    // Bind Cyclic Timer Modal
    const cycModal = document.getElementById('modal-pump-cyclic');
    const cycForm = document.getElementById('form-pump-cyclic');
    document.getElementById('btn-close-cyclic-modal')?.addEventListener('click', () => { if (cycModal) cycModal.style.display = 'none'; });
    document.getElementById('btn-cancel-cyclic-modal')?.addEventListener('click', () => { if (cycModal) cycModal.style.display = 'none'; });
    if (cycForm) {
      cycForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const pumpId = document.getElementById('cyclic-pump-id')?.value;
        const onMins = Number(document.getElementById('cyclic-on-mins')?.value || 20);
        const offMins = Number(document.getElementById('cyclic-off-mins')?.value || 40);
        try {
          await API.pumps.startCyclic(pumpId, onMins, offMins);
          window.showToast(`Cyclic loop started (${onMins}m ON / ${offMins}m OFF)`, 'success');
          if (cycModal) cycModal.style.display = 'none';
          await this.loadPumps();
        } catch (err) {
          window.showToast(`Cannot start cyclic loop: ${err.message}`, 'error');
        }
      });
    }

    // Bind Water Reach & Geofence Modal
    const p1Modal = document.getElementById('modal-pump-p1');
    const p1Form = document.getElementById('form-pump-p1');
    document.getElementById('btn-close-p1-modal')?.addEventListener('click', () => { if (p1Modal) p1Modal.style.display = 'none'; });
    document.getElementById('btn-p1-unlock-geo')?.addEventListener('click', async () => {
      const pumpId = document.getElementById('p1-pump-id')?.value;
      try {
        await API.pumps.setGeofence(pumpId, { unlock: true });
        window.showToast('Geofence lock cleared!', 'success');
        if (p1Modal) p1Modal.style.display = 'none';
        await this.loadPumps();
      } catch (err) {
        window.showToast(`Error: ${err.message}`, 'error');
      }
    });
    if (p1Form) {
      p1Form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const pumpId = document.getElementById('p1-pump-id')?.value;
        try {
          await API.pumps.updateWaterReach(pumpId, {
            currentPct: Number(document.getElementById('p1-water-cur')?.value || 0),
            targetPct: Number(document.getElementById('p1-water-target')?.value || 100),
          });
          await API.pumps.setGeofence(pumpId, {
            homeLat: Number(document.getElementById('p1-geo-lat')?.value || 30.901),
            homeLng: Number(document.getElementById('p1-geo-lng')?.value || 75.8573),
            radiusM: 50,
          });
          window.showToast('Water reach & 50m Home Geofence updated!', 'success');
          if (p1Modal) p1Modal.style.display = 'none';
          await this.loadPumps();
        } catch (err) {
          window.showToast(`Error: ${err.message}`, 'error');
        }
      });
    }

    // Bind Pump Group Create
    document.getElementById('btn-open-add-group')?.addEventListener('click', async () => {
      const name = window.prompt('Enter new Pump Group name (e.g. North Borewells):');
      if (!name || !name.trim()) return;
      try {
        const pumpsRes = await API.pumps.getAll();
        const firstIds = (pumpsRes?.pumps || []).slice(0, 2).map((p) => p.id);
        await API.pumpGroups.create(name.trim(), firstIds);
        window.showToast(`Group "${name.trim()}" created!`, 'success');
        await this.loadGroups();
      } catch (err) {
        window.showToast(`Group error: ${err.message}`, 'error');
      }
    });

    // Bind Offline SMS Command Form
    document.getElementById('form-sms-command')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const pumpId = document.getElementById('sms-pump-select')?.value;
      const command = document.getElementById('sms-cmd-select')?.value;
      const replyBox = document.getElementById('sms-reply-box');
      try {
        const res = await API.pumps.sendSmsCommand(pumpId, command);
        if (replyBox) replyBox.textContent = res.smsReply || `Command ${command} executed.`;
        window.showToast(res.smsReply || 'SMS command sent', 'success');
        await this.loadPumps();
      } catch (err) {
        if (replyBox) replyBox.textContent = `Rejected: ${err.message}`;
        window.showToast(`SMS rejected: ${err.message}`, 'error');
      }
    });
  },

  async loadGroups() {
    const container = document.getElementById('pump-groups-list');
    if (!container || !window.API?.pumpGroups) return;
    try {
      const res = await API.pumpGroups.getAll();
      const groups = res.groups || [];
      const esc = window.escapeHtml || ((v) => String(v ?? ''));
      if (!groups.length) {
        container.innerHTML = `<div style="font-size: 13px; color: var(--text-muted);">No pump groups created yet. Click "+ New Group" to batch control pumps.</div>`;
        return;
      }
      container.innerHTML = groups.map((g) => `
        <div style="border: 1px solid var(--border); border-radius: 8px; padding: 10px 12px; display: flex; justify-content: space-between; align-items: center; gap: 8px;">
          <div>
            <strong style="font-size: 13px;">${esc(g.name)}</strong>
            <div style="font-size: 11px; color: var(--text-muted);">${(g.pumpIds || []).length} pump(s) linked</div>
          </div>
          <div style="display: flex; gap: 6px;">
            <button type="button" class="btn-nav-secondary btn-grp-ctrl" data-id="${esc(g.id)}" data-act="on" style="padding: 4px 9px; font-size: 11px;">All ON</button>
            <button type="button" class="btn-nav-secondary btn-grp-ctrl" data-id="${esc(g.id)}" data-act="off" style="padding: 4px 9px; font-size: 11px;">All OFF</button>
            <button type="button" class="btn-nav-secondary btn-grp-del" data-id="${esc(g.id)}" style="padding: 4px 8px; font-size: 11px; color: #DC2626;">✕</button>
          </div>
        </div>
      `).join('');

      container.querySelectorAll('.btn-grp-ctrl').forEach((btn) => {
        btn.addEventListener('click', async () => {
          try {
            await API.pumpGroups.control(btn.getAttribute('data-id'), btn.getAttribute('data-act'));
            window.showToast(`Group turned ${btn.getAttribute('data-act').toUpperCase()}`, 'success');
            await this.loadPumps();
          } catch (err) {
            window.showToast(`Error: ${err.message}`, 'error');
          }
        });
      });

      container.querySelectorAll('.btn-grp-del').forEach((btn) => {
        btn.addEventListener('click', async () => {
          try {
            await API.pumpGroups.remove(btn.getAttribute('data-id'));
            await this.loadGroups();
          } catch (_) {}
        });
      });
    } catch (_) {}
  },

  unmount() {
    if (this.onPumpUpdate) {
      window.removeEventListener('pump-status-updated', this.onPumpUpdate);
      this.onPumpUpdate = null;
    }
  }
};

window.PumpsView = PumpsView;
