/**
 * SmartKisan Web Platform - Dashboard View
 */

const DashboardView = {
  mapInstance: null,
  refreshTimer: null,
  handlePumpStatus: null,
  handleTelemetryTick: null,

  render() {
    const user = Auth.getUser() || { name: 'Farmer' };
    const todayStr = new Intl.DateTimeFormat('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(new Date());

    return `
      <!-- Dashboard Welcome Header -->
      <div class="dashboard-header">
        <div>
          <h1 class="welcome-title">
            <span>Namaste, ${user.name}</span>
            <span style="font-size: 20px;">🌾</span>
          </h1>
          <p class="welcome-subtitle">
            ${todayStr} • Farm GIS & Smart Irrigation Command Center
          </p>
        </div>

        <div class="header-actions">
          <div class="weather-badge" id="dash-weather-badge">
            <span>☀️</span>
            <span>Ludhiana, PB:</span>
            <span class="temp">28.8°C</span>
            <span style="color: var(--text-muted); font-size: 11px;">(Humidity 42%)</span>
          </div>

          <button type="button" class="btn-refresh" id="btn-sync-telemetry">
            <span id="sync-icon">🔄</span>
            <span>Sync Telemetry</span>
          </button>
          <button type="button" class="btn-nav-secondary" id="btn-open-customize-home" style="padding: 8px 12px;">
            <span>🧩 Customize Home</span>
          </button>
        </div>
      </div>

      <!-- Electricity & 3-Phase Safety Banner (P0 Hardware Telemetry) -->
      <div id="dash-power-grid-banner" style="display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding: 14px 20px; border-radius: 12px; margin-bottom: 18px; background: #ECFDF5; border: 1px solid #A7F3D0;">
        <div style="display: flex; align-items: center; gap: 12px;">
          <span id="dash-power-icon" style="font-size: 22px;">⚡</span>
          <div>
            <div id="dash-power-title" style="font-weight: 700; font-size: 14px; color: #065F46;">Electricity Available • Safe 3-Phase Supply</div>
            <div id="dash-power-sub" style="font-size: 12px; color: #047857;">Checking live voltage &amp; R-Y-B phases...</div>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
          <div id="dash-phase-pills" style="display: flex; gap: 6px; font-size: 11px; font-weight: 700;">
            <span style="padding: 4px 8px; border-radius: 999px; background: #D1FAE5; color: #065F46;">R: OK</span>
            <span style="padding: 4px 8px; border-radius: 999px; background: #D1FAE5; color: #065F46;">Y: OK</span>
            <span style="padding: 4px 8px; border-radius: 999px; background: #D1FAE5; color: #065F46;">B: OK</span>
          </div>
          <a href="#/pumps" class="btn-nav-secondary" style="padding: 6px 12px; font-size: 12px; text-decoration: none;">Manage Timers &amp; Pumps →</a>
        </div>
      </div>

      <!-- AI Precision Advisory Quick Callout Banner -->
      <div class="ai-dashboard-callout" id="dash-widget-ai">
        <div class="ai-callout-content">
          <div class="ai-callout-icon">🤖</div>
          <div>
            <strong>AI Agronomic Advisory:</strong>
            <span>South Parcel B (Cotton) has reached critical water deficit (-23%). 1 spray window is SAFE today (06:00 - 09:30 AM).</span>
          </div>
        </div>
        <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
          <button type="button" id="btn-check-rain-skip" class="btn-nav-secondary" style="padding: 7px 12px; font-size: 12px;">🌧️ Check Rain Skip</button>
          <a href="#/ai-advisory" class="btn-ai-callout">View AI Advisory & Water Budget →</a>
        </div>
      </div>

      <!-- Top KPI Stat Cards -->
      <div class="kpi-grid" id="dash-widget-kpi">
        <div class="kpi-card">
          <div class="kpi-icon-box green">
            <span>🗺️</span>
          </div>
          <div class="kpi-info">
            <div class="kpi-label">Total Land Area</div>
            <div class="kpi-value" id="kpi-total-acres">-- <span style="font-size: 14px; font-weight: 500;">Acres</span></div>
            <div class="kpi-subtext" id="kpi-total-parcels">Loading farm parcels...</div>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-icon-box blue">
            <span>⚡</span>
          </div>
          <div class="kpi-info">
            <div class="kpi-label">Active Pumps</div>
            <div class="kpi-value" id="kpi-active-pumps">-- / --</div>
            <div class="kpi-subtext highlight-green" id="kpi-pumps-subtext">
              <span class="status-dot active"></span>
              <span>Live pumping</span>
            </div>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-icon-box amber">
            <span>💧</span>
          </div>
          <div class="kpi-info">
            <div class="kpi-label">Avg Soil Moisture</div>
            <div class="kpi-value" id="kpi-soil-moisture">64%</div>
            <div class="kpi-subtext">Optimal root zone hydration</div>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-icon-box earth">
            <span>📊</span>
          </div>
          <div class="kpi-info">
            <div class="kpi-label">Water Pumped Today</div>
            <div class="kpi-value" id="kpi-water-today">-- <span style="font-size: 14px; font-weight: 500;">L</span></div>
            <div class="kpi-subtext" id="kpi-kwh-today">0 kWh electricity used</div>
          </div>
        </div>
      </div>

      <!-- Main Dashboard Grid -->
      <div class="dashboard-grid">
        
        <!-- Left Column: Map & Pump Control Center -->
        <div class="dash-col-left">
          
          <!-- GIS Farm Map Panel -->
          <div class="dash-panel">
            <div class="panel-header">
              <div class="panel-title">
                <span>🛰️</span>
                <span>Interactive Farm GIS Map</span>
              </div>
              <div class="map-overlay-controls">
                <button type="button" class="map-filter-chip active" data-filter="all">All Layers</button>
                <button type="button" class="map-filter-chip" data-filter="fields">Parcels</button>
                <button type="button" class="map-filter-chip" data-filter="pumps">Pumps</button>
              </div>
            </div>

            <div class="map-container">
              <div id="dashboard-map"></div>
            </div>
          </div>

          <!-- Smart Pumps Control Panel -->
          <div class="dash-panel">
            <div class="panel-header">
              <div class="panel-title">
                <span>🚰</span>
                <span>Smart Pump Command Center</span>
              </div>
              <span class="panel-action" id="pumps-online-count">Loading pumps...</span>
            </div>

            <div class="pumps-grid" id="pumps-list-container">
              <div style="padding: 24px; text-align: center; color: var(--text-muted); grid-column: 1/-1;">
                Loading connected pumps...
              </div>
            </div>
          </div>

        </div>

        <!-- Right Column: Soil Status, Telemetry & Logs -->
        <div class="dash-col-right">

          <!-- Soil Moisture by Parcel -->
          <div class="dash-panel">
            <div class="panel-header">
              <div class="panel-title">
                <span>🌱</span>
                <span>Soil Moisture by Parcel</span>
              </div>
              <span class="panel-action">IoT Probes</span>
            </div>

            <div id="soil-parcels-list">
              <div class="soil-item" data-parcel="f-1">
                <div class="soil-info">
                  <span>North Parcel A (Wheat)</span>
                  <span style="color: var(--primary);">68% • Optimal</span>
                </div>
                <div class="progress-bar-bg">
                  <div class="progress-bar-fill optimal" style="width: 68%;"></div>
                </div>
              </div>

              <div class="soil-item" data-parcel="f-2">
                <div class="soil-info">
                  <span>Polyhouse 1 (Bell Pepper)</span>
                  <span style="color: var(--primary);">72% • Optimal</span>
                </div>
                <div class="progress-bar-bg">
                  <div class="progress-bar-fill optimal" style="width: 72%;"></div>
                </div>
              </div>

              <div class="soil-item" data-parcel="f-3">
                <div class="soil-info">
                  <span>South Parcel B (Cotton)</span>
                  <span style="color: var(--warning);">42% • Needs Water</span>
                </div>
                <div class="progress-bar-bg">
                  <div class="progress-bar-fill low" style="width: 42%;"></div>
                </div>
              </div>

              <div class="soil-item" data-parcel="f-4">
                <div class="soil-info">
                  <span>East Parcel C (Tomato)</span>
                  <span style="color: var(--primary);">60% • Optimal</span>
                </div>
                <div class="progress-bar-bg">
                  <div class="progress-bar-fill optimal" style="width: 60%;"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Recent Activity & Audit Logs -->
          <div class="dash-panel">
            <div class="panel-header">
              <div class="panel-title">
                <span>📋</span>
                <span>Recent Farm Activity</span>
              </div>
              <a href="#/rms-logs" class="panel-action" style="cursor: pointer; text-decoration: none; color: var(--primary); font-weight: 600;">View RMS Data Logs →</a>
            </div>

            <ul class="activity-list" id="activity-log-list">
              <li class="activity-item">
                <div class="activity-icon-badge pump-on">⚡</div>
                <div class="activity-content">
                  <div class="activity-msg">Tubewell 1 activated via Schedule</div>
                  <div class="activity-time">Today, 06:00 AM IST • North Field (Wheat)</div>
                </div>
              </li>
              <li class="activity-item">
                <div class="activity-icon-badge schedule">⏰</div>
                <div class="activity-content">
                  <div class="activity-msg">Schedule mode synced for Solar Pump 2</div>
                  <div class="activity-time">Today, 05:45 AM IST • Polyhouse 1</div>
                </div>
              </li>
              <li class="activity-item">
                <div class="activity-icon-badge pump-on">🤖</div>
                <div class="activity-content">
                  <div class="activity-msg">Drip Pump 4 adjusted by AI Soil Engine</div>
                  <div class="activity-time">Today, Flow: 220 L/min • Pulse active</div>
                </div>
              </li>
              <li class="activity-item">
                <div class="activity-icon-badge pump-off">🛑</div>
                <div class="activity-content">
                  <div class="activity-msg">Borewell 3 standby</div>
                  <div class="activity-time">Moisture threshold ready • South Field</div>
                </div>
              </li>
            </ul>
          </div>

        </div>

      </div>
      <!-- Modal: Home Page Widget Customizer (P1) -->
      <div class="modal-backdrop" id="modal-customize-home" style="display: none;">
        <div class="modal-card" style="max-width: 420px;">
          <div class="modal-header">
            <h3>🧩 Customize Home Dashboard</h3>
            <button type="button" class="btn-close-modal" id="btn-close-customize-home">✕</button>
          </div>
          <form id="form-customize-home" style="padding: 20px;">
            <p style="font-size: 13px; color: var(--text-muted); margin-top: 0;">Select the widgets you want displayed on your Home dashboard:</p>
            <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 18px; font-size: 14px;">
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" id="cust-power" checked /> ⚡ Electricity &amp; 3-Phase Status</label>
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" id="cust-ai" checked /> 🤖 AI Weather &amp; Rain-Skip Banner</label>
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" id="cust-kpi" checked /> 📊 Farm KPI Stat Cards</label>
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" id="cust-map" checked /> 🛰️ Interactive Farm GIS Map</label>
            </div>
            <div style="display: flex; gap: 10px; justify-content: flex-end;">
              <button type="button" class="btn-outline" id="btn-cancel-customize-home" style="width: auto; padding: 8px 16px;">Cancel</button>
              <button type="submit" class="btn-primary" style="width: auto; padding: 8px 18px;">Save Layout</button>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  async mount() {
    this.initMap();
    await this.loadDashboardData();
    await this.loadPowerBanner();
    await this.loadLiveWeather();
    this.initHomeCustomization();

    // Rain-skip weather check
    const rainBtn = document.getElementById('btn-check-rain-skip');
    if (rainBtn) {
      rainBtn.addEventListener('click', async () => {
        rainBtn.disabled = true;
        try {
          const r = await API.pumps.checkWeatherSkip();
          if (r?.shouldWarn) {
            window.showToast(`🌧️ ${r.maxRainProb3h}% chance of rain in next 3h — Skip schedule advisory created!`, 'warning');
          } else {
            window.showToast(`☀️ Next 3h rain probability is ${r?.maxRainProb3h ?? 0}% (below 70%). Schedules active.`, 'success');
          }
        } catch (err) {
          window.showToast(`Weather check failed: ${err.message}`, 'error');
        } finally {
          rainBtn.disabled = false;
        }
      });
    }

    // Refresh telemetry button
    const syncBtn = document.getElementById('btn-sync-telemetry');
    const syncIcon = document.getElementById('sync-icon');
    if (syncBtn) {
      syncBtn.addEventListener('click', async () => {
        if (syncIcon) syncIcon.style.animation = 'spin 1s linear infinite';
        await Promise.all([
          this.loadDashboardData(),
          this.loadLiveWeather(true)
        ]);
        if (syncIcon) syncIcon.style.animation = '';
        window.showToast('Farm telemetry, pump status, and agromet data synchronized.', 'success');
      });
    }

    // Real-Time Socket Event Listeners
    this.handlePumpStatus = (e) => {
      const detail = e.detail || {};
      const { pumpId, status } = detail;
      const card = document.querySelector(`.pump-card[data-pump-id="${pumpId}"]`);
      if (card) {
        const isRunning = status === 'on';
        if (isRunning) {
          card.classList.add('running');
        } else {
          card.classList.remove('running');
        }
        const dot = card.querySelector('.status-dot');
        if (dot) dot.className = `status-dot ${isRunning ? 'active' : ''}`;
        const label = card.querySelector('.pump-status-indicator span:last-child');
        if (label) label.textContent = isRunning ? 'Running' : 'Standby';
        const btn = card.querySelector('.btn-toggle-pump');
        if (btn) {
          btn.className = `btn-toggle-pump ${isRunning ? 'turn-off' : 'turn-on'}`;
          btn.setAttribute('data-next-action', isRunning ? 'off' : 'on');
          btn.innerHTML = `<span>${isRunning ? 'Turn Off' : 'Turn On'}</span>`;
        }
      }
      this.refreshKPICounts();
    };

    this.handleTelemetryTick = (e) => {
      const { totalToday } = e.detail || {};
      const waterTodayEl = document.getElementById('kpi-water-today');
      if (waterTodayEl && totalToday) {
        waterTodayEl.innerHTML = `${totalToday.toLocaleString()} <span style="font-size: 14px; font-weight: 500;">L</span>`;
      }
    };

    window.addEventListener('pump-status-updated', this.handlePumpStatus);
    window.addEventListener('telemetry-tick', this.handleTelemetryTick);

    // Auto sync every 30 seconds
    this.refreshTimer = setInterval(() => {
      this.loadDashboardData(true);
      this.loadPowerBanner();
    }, 30000);
  },

  initHomeCustomization() {
    const applyPrefs = (prefs) => {
      const powerEl = document.getElementById('dash-power-grid-banner');
      const aiEl = document.getElementById('dash-widget-ai');
      const kpiEl = document.getElementById('dash-widget-kpi');
      const mapPanel = document.getElementById('dashboard-map')?.closest('.dash-panel');
      if (powerEl) powerEl.style.display = prefs.power === false ? 'none' : 'flex';
      if (aiEl) aiEl.style.display = prefs.ai === false ? 'none' : 'flex';
      if (kpiEl) kpiEl.style.display = prefs.kpi === false ? 'none' : 'grid';
      if (mapPanel) mapPanel.style.display = prefs.map === false ? 'none' : 'block';
    };

    let prefs = { power: true, ai: true, kpi: true, map: true };
    try {
      const raw = localStorage.getItem('smartkisan_dash_widgets');
      if (raw) prefs = { ...prefs, ...JSON.parse(raw) };
    } catch (_) {}
    applyPrefs(prefs);

    if (window.API?.auth?.getProfile) {
      API.auth.getProfile().then((res) => {
        if (res?.profile?.dashboard_widgets) {
          try {
            const remote = typeof res.profile.dashboard_widgets === 'string'
              ? JSON.parse(res.profile.dashboard_widgets)
              : res.profile.dashboard_widgets;
            prefs = { ...prefs, ...remote };
            localStorage.setItem('smartkisan_dash_widgets', JSON.stringify(prefs));
            applyPrefs(prefs);
          } catch (_) {}
        }
      }).catch(() => {});
    }

    const openBtn = document.getElementById('btn-open-customize-home');
    const modal = document.getElementById('modal-customize-home');
    const closeBtn = document.getElementById('btn-close-customize-home');
    const cancelBtn = document.getElementById('btn-cancel-customize-home');
    const form = document.getElementById('form-customize-home');

    if (openBtn && modal) {
      openBtn.addEventListener('click', () => {
        document.getElementById('cust-power').checked = prefs.power !== false;
        document.getElementById('cust-ai').checked = prefs.ai !== false;
        document.getElementById('cust-kpi').checked = prefs.kpi !== false;
        document.getElementById('cust-map').checked = prefs.map !== false;
        modal.style.display = 'flex';
      });
    }
    if (closeBtn && modal) closeBtn.addEventListener('click', () => { modal.style.display = 'none'; });
    if (cancelBtn && modal) cancelBtn.addEventListener('click', () => { modal.style.display = 'none'; });

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        prefs = {
          power: document.getElementById('cust-power')?.checked !== false,
          ai: document.getElementById('cust-ai')?.checked !== false,
          kpi: document.getElementById('cust-kpi')?.checked !== false,
          map: document.getElementById('cust-map')?.checked !== false,
        };
        localStorage.setItem('smartkisan_dash_widgets', JSON.stringify(prefs));
        applyPrefs(prefs);
        try { await API.auth.updateProfile({ dashboardWidgets: prefs }); } catch (_) {}
        if (modal) modal.style.display = 'none';
        window.showToast('Home dashboard layout saved!', 'success');
      });
    }
  },

  async loadPowerBanner() {
    const banner = document.getElementById('dash-power-grid-banner');
    const titleEl = document.getElementById('dash-power-title');
    const subEl = document.getElementById('dash-power-sub');
    const iconEl = document.getElementById('dash-power-icon');
    const pillsEl = document.getElementById('dash-phase-pills');
    if (!banner || !window.API?.pumps?.getPowerSummary) return;

    try {
      const res = await API.pumps.getPowerSummary();
      const ps = res?.powerSummary;
      if (!ps) return;

      const primary = (ps.pumps || [])[0] || {};
      const powerOk = ps.electricityAvailable !== false;
      const singlePh = ps.anySinglePhasing === true;
      const v = ps.averageVoltage ?? primary.voltage_v;
      const pausedCount = (ps.pumps || []).filter((p) => p.timer_status === 'paused_power_cut').length;

      if (!powerOk) {
        banner.style.background = '#FEF2F2';
        banner.style.borderColor = '#FECACA';
        if (iconEl) iconEl.textContent = '🔌';
        if (titleEl) {
          titleEl.style.color = '#991B1B';
          titleEl.textContent = 'POWER CUT DETECTED — Electricity Unavailable';
        }
        if (subEl) {
          subEl.style.color = '#B91C1C';
          subEl.textContent = pausedCount > 0
            ? `${pausedCount} active timer(s) paused cleanly — will auto-resume remaining minutes when power returns.`
            : 'Automated safety gate is holding pump starts until stable power returns.';
        }
      } else if (singlePh) {
        banner.style.background = '#FFFBEB';
        banner.style.borderColor = '#FDE68A';
        if (iconEl) iconEl.textContent = '⚠️';
        if (titleEl) {
          titleEl.style.color = '#92400E';
          titleEl.textContent = 'SINGLE PHASING WARNING — Motor Protection Active';
        }
        if (subEl) {
          subEl.style.color = '#B45309';
          subEl.textContent = `Line Voltage: ${v != null ? `${v}V` : 'N/A'} • Pump start blocked to prevent winding burnout.`;
        }
      } else {
        banner.style.background = '#ECFDF5';
        banner.style.borderColor = '#A7F3D0';
        if (iconEl) iconEl.textContent = '⚡';
        if (titleEl) {
          titleEl.style.color = '#065F46';
          titleEl.textContent = `Electricity Available${v != null ? ` • ${v}V Line Supply` : ''}`;
        }
        if (subEl) {
          subEl.style.color = '#047857';
          const minV = primary.min_safe_voltage ?? 380;
          const maxV = primary.max_safe_voltage ?? 440;
          subEl.textContent = `Safe Operating Window (${minV}V–${maxV}V) • Auto Dry-Run & Power-Cut Resume Armed`;
        }
      }

      if (pillsEl) {
        const pr = primary.phase_r !== false && powerOk;
        const py = primary.phase_y !== false && powerOk;
        const pb = primary.phase_b !== false && powerOk;
        const pill = (lbl, ok) => `<span style="padding: 4px 8px; border-radius: 999px; background: ${ok ? '#D1FAE5' : '#FEE2E2'}; color: ${ok ? '#065F46' : '#991B1B'};">${lbl}: ${ok ? 'OK' : 'OFF'}</span>`;
        pillsEl.innerHTML = pill('R', pr) + pill('Y', py) + pill('B', pb);
      }

      if (Array.isArray(res.alerts) && res.alerts.length > 0 && typeof window.triggerCriticalAlertModal === 'function') {
        window.triggerCriticalAlertModal(res.alerts[0]);
      }
    } catch (_) {}
  },

  async loadLiveWeather(forceRefresh = false) {
    if (!window.WeatherService) return;
    try {
      const weather = await window.WeatherService.fetchAgroWeather(forceRefresh);
      const badge = document.getElementById('dash-weather-badge');
      if (badge && weather.current) {
        const { temp, humidity } = weather.current;
        badge.innerHTML = `
          <span>☀️</span>
          <span>${weather.location || 'Ludhiana, PB'}:</span>
          <span class="temp">${temp}°C</span>
          <span style="color: var(--text-muted); font-size: 11px;">(Humidity ${humidity}%)</span>
        `;
      }
    } catch (e) {}
  },

  refreshKPICounts() {
    const runningCards = document.querySelectorAll('.pump-card.running').length;
    const totalCards = document.querySelectorAll('.pump-card').length;
    const activeEl = document.getElementById('kpi-active-pumps');
    if (activeEl) {
      activeEl.textContent = `${runningCards} / ${totalCards || 4}`;
    }
    const onlineCountEl = document.getElementById('pumps-online-count');
    if (onlineCountEl) {
      onlineCountEl.textContent = `${runningCards} Running • ${totalCards || 4} Connected`;
    }
  },

  initMap() {
    const mapEl = document.getElementById('dashboard-map');
    if (!mapEl) return;

    if (typeof L !== 'undefined') {
      try {
        if (this.mapInstance) {
          this.mapInstance.remove();
        }

        const farmCoords = [30.9010, 75.8573]; 
        const map = L.map('dashboard-map', {
          zoomControl: true,
          scrollWheelZoom: false
        }).setView(farmCoords, 15);

        // Satellite Tile Layer (ArcGIS World Imagery)
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
          attribution: 'Esri, Maxar, Earthstar Geographics',
          maxZoom: 18
        }).addTo(map);

        // Crop Parcel Polygons
        const parcels = [
          {
            name: 'North Parcel A (Wheat)',
            color: '#2E7D32',
            coords: [
              [30.9030, 75.8550],
              [30.9055, 75.8590],
              [30.9035, 75.8610],
              [30.9015, 75.8570]
            ]
          },
          {
            name: 'Polyhouse 1 (Bell Pepper)',
            color: '#F59E0B',
            coords: [
              [30.9005, 75.8540],
              [30.9025, 75.8570],
              [30.9010, 75.8585],
              [30.8995, 75.8555]
            ]
          },
          {
            name: 'South Parcel B (Cotton)',
            color: '#8D6E63',
            coords: [
              [30.8985, 75.8560],
              [30.9005, 75.8595],
              [30.8985, 75.8620],
              [30.8965, 75.8580]
            ]
          }
        ];

        parcels.forEach(p => {
          L.polygon(p.coords, {
            color: p.color,
            weight: 2,
            opacity: 0.9,
            fillColor: p.color,
            fillOpacity: 0.35
          }).addTo(map).bindPopup(`<strong>${p.name}</strong><br/>Live Soil Moisture: Optimal`);
        });

        // Animated Pump Markers
        const activePumpIcon = L.divIcon({
          className: 'custom-pump-marker active-pulse',
          html: '<div style="background:#2E7D32;color:white;border:2px solid white;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 10px rgba(46,125,50,0.8);font-size:13px;">⚡</div>',
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        });

        const standbyPumpIcon = L.divIcon({
          className: 'custom-pump-marker',
          html: '<div style="background:#6B7280;color:white;border:2px solid white;border-radius:50%;width:26px;height:26px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,0.4);font-size:12px;">⚡</div>',
          iconSize: [26, 26],
          iconAnchor: [13, 13]
        });

        L.marker([30.9035, 75.8580], { icon: activePumpIcon }).addTo(map)
          .bindPopup('<strong>Tubewell 1 (Active)</strong><br/>Power: 7.5 HP<br/>Mode: Schedule<br/><span style="color:#2E7D32;font-weight:600;">● Live Pumping (450 L/min)</span>');

        L.marker([30.9010, 75.8565], { icon: standbyPumpIcon }).addTo(map)
          .bindPopup('<strong>Solar Pump 2 (Standby)</strong><br/>Power: 5.0 HP<br/>Mode: Auto');

        this.mapInstance = map;
      } catch (err) {
        console.warn('Map initialization failed:', err);
      }
    } else {
      mapEl.innerHTML = `
        <div style="height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; background:#1F2937; color:#F3F4F6; text-align:center; padding:20px;">
          <div style="font-size:32px; margin-bottom:8px;">🗺️</div>
          <strong>Farm GIS Satellite Schematic</strong>
          <p style="font-size:12px; color:#9CA3AF; margin-top:4px;">18.5 Acres mapped across 4 parcels • 4 Smart Pumps Online</p>
        </div>
      `;
    }
  },

  async loadDashboardData(silent = false) {
    try {
      const [pumpsRes, summaryRes, fieldsRes] = await Promise.all([
        API.pumps.getAll(),
        API.pumps.getTodaySummary(),
        API.fields.getAll().catch(() => ({ fields: [] }))
      ]);

      const pumps = pumpsRes.pumps || [];
      const summary = summaryRes.summary || {};
      const fields = fieldsRes.fields || [];

      this.updateKPIs(pumps, summary, fields);
      this.renderPumps(pumps);
      this.renderFieldMoisture(fields);
      this.renderRecentActivity(pumps);
    } catch (err) {
      if (!silent) {
        console.error('Failed to load dashboard data:', err);
      }
    }
  },

  updateKPIs(pumps, summary, fields = []) {
    const activePumps = pumps.filter(p => p.status === 'on').length;
    const totalPumps = pumps.length;

    const totalAcres = fields.reduce((sum, f) => sum + (Number(f.area ?? f.area_acres) || 0), 0);
    const acresEl = document.getElementById('kpi-total-acres');
    const parcelsSubEl = document.getElementById('kpi-total-parcels');
    if (acresEl) {
      acresEl.innerHTML = `${totalAcres.toFixed(1)} <span style="font-size: 14px; font-weight: 500;">Acres</span>`;
    }
    if (parcelsSubEl) {
      parcelsSubEl.textContent = `${fields.length} active crop parcel(s)`;
    }

    const activeEl = document.getElementById('kpi-active-pumps');
    if (activeEl) {
      activeEl.textContent = `${activePumps} / ${totalPumps}`;
    }

    const onlineCountEl = document.getElementById('pumps-online-count');
    if (onlineCountEl) {
      onlineCountEl.textContent = `${activePumps} Running • ${totalPumps} Connected`;
    }

    const waterTodayEl = document.getElementById('kpi-water-today');
    if (waterTodayEl && summary.litres != null) {
      waterTodayEl.innerHTML = `${Number(summary.litres).toLocaleString()} <span style="font-size: 14px; font-weight: 500;">L</span>`;
    }

    const kwhEl = document.getElementById('kpi-kwh-today');
    if (kwhEl && summary.kwh != null) {
      kwhEl.textContent = `${summary.kwh} kWh electricity used`;
    }

    const moistureValues = fields.map(f => f.soil_moisture).filter(v => typeof v === 'number');
    const avgMoistureEl = document.getElementById('kpi-soil-moisture');
    if (avgMoistureEl && moistureValues.length > 0) {
      const avg = Math.round(moistureValues.reduce((a, b) => a + b, 0) / moistureValues.length);
      avgMoistureEl.textContent = `${avg}%`;
    }
  },

  renderFieldMoisture(fields = []) {
    const list = document.getElementById('soil-parcels-list');
    if (!list || fields.length === 0) return;

    list.innerHTML = fields.slice(0, 5).map(f => {
      const m = f.soil_moisture ?? 62;
      const cls = m >= 55 ? 'optimal' : 'low';
      const label = m >= 55 ? 'Optimal' : 'Needs Water';
      const color = m >= 55 ? 'var(--primary)' : 'var(--warning)';
      const crop = f.crop_name || f.crop || 'Crop';
      return `
        <div class="soil-item" data-parcel="${f.id}">
          <div class="soil-info">
            <span>${f.name} (${crop})</span>
            <span style="color: ${color};">${m}% • ${label}</span>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill ${cls}" style="width: ${m}%;"></div>
          </div>
        </div>
      `;
    }).join('');
  },

  renderRecentActivity(pumps = []) {
    const list = document.getElementById('activity-log-list');
    if (!list || pumps.length === 0) return;

    list.innerHTML = pumps.slice(0, 4).map(p => {
      const isOn = p.status === 'on';
      const modeText = (p.mode || 'manual').toUpperCase();
      const timeLabel = p.last_turned_on
        ? new Date(p.last_turned_on).toLocaleString('en-IN')
        : (p.location || 'Connected IoT Controller');
      return `
        <li class="activity-item">
          <div class="activity-icon-badge ${isOn ? 'pump-on' : 'pump-off'}">${isOn ? '⚡' : '🛑'}</div>
          <div class="activity-content">
            <div class="activity-msg">${p.name} • ${isOn ? 'Running' : 'Standby'} (${modeText})</div>
            <div class="activity-time">${timeLabel}</div>
          </div>
        </li>
      `;
    }).join('');
  },

  renderPumps(pumps) {
    const container = document.getElementById('pumps-list-container');
    if (!container) return;

    if (pumps.length === 0) {
      container.innerHTML = `
        <div style="padding: 24px; text-align: center; color: var(--text-muted); grid-column: 1/-1;">
          No pumps registered yet. Connect your first IoT smart pump controller.
        </div>
      `;
      return;
    }

    container.innerHTML = pumps.map(pump => {
      const isRunning = pump.status === 'on';
      const mode = (pump.mode || 'manual').toLowerCase();
      const modeClass = mode === 'schedule' ? 'schedule' : (mode === 'auto' ? 'auto' : (mode === 'ai' ? 'ai' : ''));
      const scheduleSnippet = pump.schedule_time 
        ? `<div style="font-size:11px; color:var(--text-muted); margin-top:4px;">⏱️ ${pump.schedule_time}</div>`
        : '';

      return `
        <div class="pump-card ${isRunning ? 'running' : ''}" data-pump-id="${pump.id}">
          <div class="pump-card-header">
            <div>
              <div class="pump-name">${pump.name}</div>
              <div class="pump-field">📍 ${pump.location || 'Main Farm Parcel'}</div>
              ${scheduleSnippet}
            </div>
            <span class="mode-badge ${modeClass}">${pump.mode || 'Manual'}</span>
          </div>

          <div class="pump-telemetry-row">
            <div class="telemetry-item">
              Rating
              <strong>${pump.power_rating || '5.0'} HP</strong>
            </div>
            <div class="telemetry-item">
              Flow Rate
              <strong>${pump.flow_rate || '350'} L/min</strong>
            </div>
          </div>

          <div class="pump-card-footer">
            <div class="pump-status-indicator">
              <span class="status-dot ${isRunning ? 'active' : ''}"></span>
              <span>${isRunning ? 'Running' : 'Standby'}</span>
            </div>

            <button 
              type="button" 
              class="btn-toggle-pump ${isRunning ? 'turn-off' : 'turn-on'}"
              data-id="${pump.id}"
              data-next-action="${isRunning ? 'off' : 'on'}"
            >
              <span>${isRunning ? 'Turn Off' : 'Turn On'}</span>
            </button>
          </div>
        </div>
      `;
    }).join('');

    // Attach Toggle Action Event Listeners
    container.querySelectorAll('.btn-toggle-pump').forEach(btn => {
      btn.addEventListener('click', async () => {
        const pumpId = btn.getAttribute('data-id');
        const nextAction = btn.getAttribute('data-next-action');

        try {
          btn.disabled = true;
          btn.textContent = 'Updating...';

          if (window.SmartKisanSocket && typeof window.SmartKisanSocket.sendPumpCommand === 'function') {
            await window.SmartKisanSocket.sendPumpCommand(pumpId, nextAction);
          } else {
            await API.pumps.control(pumpId, nextAction);
          }
          
          window.showToast(`Command sent: Pump switched ${nextAction.toUpperCase()}`, 'success');
          await this.loadDashboardData();
        } catch (err) {
          window.showToast(`Failed to switch pump: ${err.message}`, 'error');
        } finally {
          btn.disabled = false;
        }
      });
    });
  },

  unmount() {
    if (this.mapInstance) {
      try {
        this.mapInstance.remove();
      } catch (e) {}
      this.mapInstance = null;
    }
    if (this.refreshTimer) {
      clearInterval(this.refreshTimer);
      this.refreshTimer = null;
    }
    if (this.handlePumpStatus) {
      window.removeEventListener('pump-status-updated', this.handlePumpStatus);
      this.handlePumpStatus = null;
    }
    if (this.handleTelemetryTick) {
      window.removeEventListener('telemetry-tick', this.handleTelemetryTick);
      this.handleTelemetryTick = null;
    }
  }
};

window.DashboardView = DashboardView;
