/**
 * SmartKisan Web Platform - Interactive "Watch & Repeat" Tutorials & Field Guides
 * Visual step-by-step walkthroughs modeled for farmers & field operators
 */

const GuidesView = {
  activeTrackId: 'pump-modes',
  activeStepIdx: 0,

  tracks: [
    {
      id: 'pump-modes',
      badge: '1.1 • AUTOMATION',
      title: 'Master Pump Modes &',
      titleHighlight: 'Auto-Scheduling.',
      subtitle: 'Watch the cursor. Then repeat on your farm dashboard.',
      ctaLabel: 'Open Schedules',
      ctaHref: '#/schedules',
      steps: [
        {
          num: '01',
          label: 'Pick Control Mode',
          caption: 'Select "Schedule" or "AI Adaptive" on your pump card instead of keeping Manual mode all day.',
          url: 'smart-kissan-web.onrender.com/#/pumps',
          cursorX: '74%',
          cursorY: '42%',
          previewHtml: `
            <div class="g-mock-card">
              <div class="g-mock-row">
                <div><strong>Tubewell 1 (7.5 HP)</strong><div class="g-mock-sub">North Parcel A • Wheat</div></div>
                <span class="g-pill-green">ONLINE</span>
              </div>
              <div class="g-mock-modes">
                <span class="g-mode-btn">Manual</span>
                <span class="g-mode-btn g-target-ring">Schedule</span>
                <span class="g-mode-btn">Auto</span>
                <span class="g-mode-btn">AI</span>
              </div>
            </div>
          `
        },
        {
          num: '02',
          label: 'Set Time Window',
          caption: 'Choose start & stop times (e.g. 06:00 → 08:00 AM) and repeat days for morning watering.',
          url: 'smart-kissan-web.onrender.com/#/schedules',
          cursorX: '58%',
          cursorY: '54%',
          previewHtml: `
            <div class="g-mock-card">
              <div class="g-mock-title">Create Irrigation Schedule</div>
              <div class="g-mock-grid2">
                <div class="g-mock-input">Start: <strong>06:00 AM</strong></div>
                <div class="g-mock-input g-target-ring">Stop: <strong>08:00 AM</strong></div>
              </div>
              <div class="g-mock-days">Mon • Wed • Fri • Sun</div>
            </div>
          `
        },
        {
          num: '03',
          label: 'Enable Rain & Cutoff',
          caption: 'Keep Rain Forecast Guard & Soil Moisture Cutoff (65%) active to stop over-watering automatically.',
          url: 'smart-kissan-web.onrender.com/#/schedules',
          cursorX: '64%',
          cursorY: '62%',
          previewHtml: `
            <div class="g-mock-card">
              <div class="g-mock-input">Cutoff Moisture: <strong>&gt; 65%</strong></div>
              <div class="g-mock-check g-target-ring">☑ Rain Forecast Protection Enabled</div>
              <div class="g-mock-note">Pump pauses automatically if rain probability exceeds threshold.</div>
            </div>
          `
        },
        {
          num: '04',
          label: 'Verify MQTT Sync',
          caption: 'Confirm the active schedule card displays "Sync: MQTT Active" — the cloud runner executes on time.',
          url: 'smart-kissan-web.onrender.com/#/schedules',
          cursorX: '48%',
          cursorY: '72%',
          previewHtml: `
            <div class="g-mock-card">
              <div class="g-mock-row"><strong>Tubewell 1 Schedule</strong><span class="g-pill-amber">ACTIVE SCHEDULE</span></div>
              <div class="g-mock-window">06:00 → 08:00 IST (120 mins)</div>
              <div class="g-mock-sync g-target-ring">✓ Sync: MQTT Active</div>
            </div>
          `
        }
      ]
    },
    {
      id: 'rms-codes',
      badge: '1.2 • TELEMETRY',
      title: 'Read RMS Hardware &',
      titleHighlight: 'Fault Codes.',
      subtitle: 'Spot dry-run or phase failures in seconds before motor damage.',
      ctaLabel: 'Open RMS Logs',
      ctaHref: '#/rms-logs',
      steps: [
        {
          num: '01',
          label: 'Check Live Stream',
          caption: 'Verify the "Live" pulse indicator in RMS Logs — telemetry refreshes every 4.5s directly from nodes.',
          url: 'smart-kissan-web.onrender.com/#/rms-logs',
          cursorX: '84%',
          cursorY: '26%',
          previewHtml: `
            <div class="g-mock-card">
              <div class="g-mock-row">
                <strong>RMS Hardware Telemetry</strong>
                <span class="g-pill-red g-target-ring">● Live 4.5s</span>
              </div>
              <div class="g-mock-sub">50 active nodes • 3-Phase voltage &amp; current stream</div>
            </div>
          `
        },
        {
          num: '02',
          label: 'Triage Fault Codes',
          caption: '00 = Normal, 08 = Dry Run Trip (no water), 10 = Phase Loss, 09 = Overload, 9999 = Node Standby.',
          url: 'smart-kissan-web.onrender.com/#/rms-logs',
          cursorX: '52%',
          cursorY: '56%',
          previewHtml: `
            <div class="g-mock-card">
              <table class="g-mock-table">
                <tr><th>ID</th><th>power</th><th>motor</th><th>fault_code</th><th>voltage_v</th></tr>
                <tr><td>471</td><td>1</td><td>1</td><td><span class="g-code-ok">00</span></td><td>697 V</td></tr>
                <tr class="g-target-ring"><td>585</td><td>1</td><td>0</td><td><span class="g-code-err">08</span></td><td>746 V</td></tr>
                <tr><td>632</td><td>1</td><td>0</td><td><span class="g-code-warn">10</span></td><td>803 V</td></tr>
              </table>
            </div>
          `
        },
        {
          num: '03',
          label: 'Inspect GPS & JSON',
          caption: 'Click the green Pin icon to open the pump parcel on the map, or {} to inspect raw hardware JSON.',
          url: 'smart-kissan-web.onrender.com/#/rms-logs',
          cursorX: '86%',
          cursorY: '64%',
          previewHtml: `
            <div class="g-mock-card">
              <div class="g-mock-row">
                <div><strong>Node 471 • IMEI 8641290...</strong><div class="g-mock-sub">Lat: 30.9010 • Lng: 75.8573</div></div>
                <div style="display:flex; gap:6px;">
                  <span class="g-icon-btn g-target-ring">📍</span>
                  <span class="g-icon-btn">{}</span>
                </div>
              </div>
            </div>
          `
        },
        {
          num: '04',
          label: 'Export CSV Audit',
          caption: 'Click "Export CSV" top-right anytime to download timestamped logs for maintenance audits.',
          url: 'smart-kissan-web.onrender.com/#/rms-logs',
          cursorX: '84%',
          cursorY: '28%',
          previewHtml: `
            <div class="g-mock-card">
              <div class="g-mock-row">
                <strong>Daily Telemetry Archive</strong>
                <span class="g-pill-green g-target-ring">📥 Export CSV</span>
              </div>
              <div class="g-mock-sub">Downloads full 15-column RMS heartbeat spreadsheet</div>
            </div>
          `
        }
      ]
    },
    {
      id: 'npk-calc',
      badge: '1.3 • AGRONOMY',
      title: 'Calculate NPK Bags &',
      titleHighlight: 'Urea Offset.',
      subtitle: 'Get exact shop quantities based on your Soil Health Card.',
      ctaLabel: 'Open NPK Calculator',
      ctaHref: '#/fertilizer',
      steps: [
        {
          num: '01',
          label: 'Select Crop & Area',
          caption: 'Choose your crop (Wheat, Paddy, Cotton, etc.) and enter exact land area in Acres, Bigha, or Hectares.',
          url: 'smart-kissan-web.onrender.com/#/fertilizer',
          cursorX: '44%',
          cursorY: '42%',
          previewHtml: `
            <div class="g-mock-card">
              <div class="g-mock-grid2">
                <div class="g-mock-input g-target-ring">Crop: <strong>Wheat</strong></div>
                <div class="g-mock-input">Area: <strong>5 Acres</strong></div>
              </div>
              <div class="g-mock-sub" style="margin-top:8px;">Automatically converts Bigha (0.2529 ha) &amp; Acres</div>
            </div>
          `
        },
        {
          num: '02',
          label: 'Enter Soil Health Grades',
          caption: 'Set Low (+25% dose), Medium (100% standard), or High (-25% conservation) from your Soil Health Card.',
          url: 'smart-kissan-web.onrender.com/#/fertilizer',
          cursorX: '62%',
          cursorY: '56%',
          previewHtml: `
            <div class="g-mock-card">
              <div class="g-mock-title">Soil Health Card Fertility</div>
              <div class="g-mock-modes">
                <span class="g-mode-btn g-target-ring">N: Low (+25%)</span>
                <span class="g-mode-btn">P: Medium</span>
                <span class="g-mode-btn">K: High (-25%)</span>
              </div>
            </div>
          `
        },
        {
          num: '03',
          label: 'Review DAP N-Offset',
          caption: 'DAP supplies 18% Nitrogen — SmartKisan automatically subtracts that Nitrogen from your Urea bags.',
          url: 'smart-kissan-web.onrender.com/#/fertilizer',
          cursorX: '68%',
          cursorY: '60%',
          previewHtml: `
            <div class="g-mock-card">
              <div class="g-mock-grid2">
                <div class="g-mock-input">DAP (50kg): <strong>5.4 Bags</strong></div>
                <div class="g-mock-input g-target-ring">Urea (45kg): <strong>10.2 Bags</strong></div>
              </div>
              <div class="g-mock-note">Includes 18% N credit from DAP to stop over-fertilization</div>
            </div>
          `
        },
        {
          num: '04',
          label: 'Follow 3-Stage Split',
          caption: 'Apply 100% DAP & MOP at sowing (Basal), then split Urea into 21-day & 45-day top dressings.',
          url: 'smart-kissan-web.onrender.com/#/fertilizer',
          cursorX: '50%',
          cursorY: '70%',
          previewHtml: `
            <div class="g-mock-card">
              <div class="g-mock-sync g-target-ring">Stage 1: Basal (100% DAP + MOP + 40% Urea)</div>
              <div class="g-mock-sub" style="margin-top:6px;">Stage 2 (21d) &amp; Stage 3 (45d): Remaining Urea doses</div>
            </div>
          `
        }
      ]
    },
    {
      id: 'account-fields',
      badge: '1.4 • ONBOARDING',
      title: 'Setup Account, OTP &',
      titleHighlight: 'Crop Parcels.',
      subtitle: 'Configure your farm profile, reset password, and map fields.',
      ctaLabel: 'Open Fields Map',
      ctaHref: '#/fields',
      steps: [
        {
          num: '01',
          label: 'Choose Valid Username',
          caption: 'Start username with a letter (3–20 chars, letters/digits/dots/underscores only, no @ or spaces).',
          url: 'smart-kissan-web.onrender.com/#/register',
          cursorX: '66%',
          cursorY: '42%',
          previewHtml: `
            <div class="g-mock-card">
              <div class="g-mock-grid2">
                <div class="g-mock-input">Name: <strong>Ramesh Singh</strong></div>
                <div class="g-mock-input g-target-ring">Username: <strong>ramesh_pb</strong> ✓</div>
              </div>
              <div class="g-mock-sub" style="margin-top:8px;">Sign in anytime using either email or username</div>
            </div>
          `
        },
        {
          num: '02',
          label: 'Forgot Password via OTP',
          caption: 'Click "Forgot password?" on Login to request a 6-digit email OTP and set a new password instantly.',
          url: 'smart-kissan-web.onrender.com/#/login',
          cursorX: '74%',
          cursorY: '62%',
          previewHtml: `
            <div class="g-mock-card">
              <div class="g-mock-title">🔐 Reset Password via OTP</div>
              <div class="g-mock-input g-target-ring">1. Send Reset OTP → 2. Enter Code &amp; New Password</div>
            </div>
          `
        },
        {
          num: '03',
          label: 'Map Crop Parcels',
          caption: 'Go to Farm GIS & Crops → "+ Add Crop Parcel" to enter acreage, crop name, and soil type to PostgreSQL.',
          url: 'smart-kissan-web.onrender.com/#/fields',
          cursorX: '78%',
          cursorY: '32%',
          previewHtml: `
            <div class="g-mock-card">
              <div class="g-mock-row">
                <strong>My Farm Parcels</strong>
                <span class="g-pill-green g-target-ring">+ Add Crop Parcel</span>
              </div>
              <div class="g-mock-sub">North Parcel A • 6.5 Acres • Wheat</div>
            </div>
          `
        },
        {
          num: '04',
          label: 'Check Subsidy Eligibility',
          caption: 'Visit Govt Schemes and open Eligibility Checker to match PM-KUSUM (60% solar) & PMFBY insurance.',
          url: 'smart-kissan-web.onrender.com/#/schemes',
          cursorX: '54%',
          cursorY: '58%',
          previewHtml: `
            <div class="g-mock-card">
              <div class="g-mock-row"><strong>Quick Eligibility Checker</strong><span class="g-pill-amber">7 SCHEMES</span></div>
              <div class="g-mock-sync g-target-ring">✓ Eligible: PM-KUSUM Solar Pump (Up to 60% Subsidy)</div>
            </div>
          `
        }
      ]
    }
  ],

  render() {
    const trackIdx = this.tracks.findIndex(t => t.id === this.activeTrackId);
    const track = this.tracks[trackIdx >= 0 ? trackIdx : 0];
    const step = track.steps[this.activeStepIdx] || track.steps[0];
    const totalSteps = track.steps.length;
    const progressPct = Math.round(((this.activeStepIdx + 1) / totalSteps) * 100);

    return `
      <div class="guides-stage">
        <div class="guides-top-bar">
          <div class="guides-brand-kicker">
            <span>📖 SMARTKISAN INTERACTIVE WALKTHROUGHS</span>
          </div>
          <div class="guides-track-tabs">
            ${this.tracks.map(t => `
              <button type="button" class="guide-track-tab ${t.id === track.id ? 'active' : ''}" data-track="${t.id}">
                ${t.badge.split('•')[1].trim()}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="guides-hero-header">
          <div class="guides-module-label">— ${track.badge}</div>
          <h1 class="guides-hero-title">
            ${track.title} <span>${track.titleHighlight}</span>
          </h1>
          <p class="guides-hero-sub">${track.subtitle}</p>
        </div>

        <div class="guides-workspace">
          <!-- Left Step Column -->
          <div class="guides-steps-col">
            <div class="guides-steps-list">
              ${track.steps.map((s, idx) => {
                const isDone = idx < this.activeStepIdx;
                const isActive = idx === this.activeStepIdx;
                return `
                  <button type="button" class="guide-step-card ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}" data-step="${idx}">
                    <span class="guide-step-num">${isDone ? '✓' : s.num}</span>
                    <span class="guide-step-label">${s.label}</span>
                  </button>
                `;
              }).join('')}
            </div>

            <div class="guides-try-box">
              <div class="guides-try-caption">WATCH, THEN TRY IT YOURSELF</div>
              <div class="guides-try-divider"></div>
              <a href="${track.ctaHref}" class="btn-guide-yellow-outline">
                ${track.ctaLabel} →
              </a>
            </div>
          </div>

          <!-- Right Visual Interactive Frame -->
          <div class="guides-preview-col">
            <div class="guide-browser-frame">
              <div class="guide-browser-chrome">
                <div class="guide-chrome-dots">
                  <span></span><span></span><span></span>
                </div>
                <div class="guide-chrome-url">${step.url}</div>
              </div>
              <div class="guide-browser-body">
                ${step.previewHtml}
                <div class="guide-cursor-pointer" style="left: ${step.cursorX}; top: ${step.cursorY};" aria-hidden="true">
                  <div class="guide-cursor-pulse"></div>
                  <div class="guide-cursor-arrow">➤</div>
                </div>
              </div>
            </div>
            <div class="guide-step-caption">${step.caption}</div>
          </div>
        </div>

        <!-- Bottom Progress Footer -->
        <div class="guides-footer-bar">
          <div class="guides-footer-meta">
            <span><strong>${track.badge}</strong> • Step ${step.num} / 0${totalSteps}</span>
            <div class="guides-progress-track">
              <div class="guides-progress-fill" style="width: ${progressPct}%;"></div>
            </div>
          </div>

          <div class="guides-footer-actions">
            <button type="button" class="btn-guide-prev" id="btn-guide-prev" ${this.activeStepIdx === 0 && trackIdx === 0 ? 'disabled' : ''}>
              Previous
            </button>
            <button type="button" class="btn-guide-continue" id="btn-guide-next">
              ${this.activeStepIdx < totalSteps - 1 ? 'Continue' : (trackIdx < this.tracks.length - 1 ? 'Next Module →' : 'Try Feature Live →')}
            </button>
          </div>
        </div>
      </div>
    `;
  },

  mount() {
    this.bindEvents();
  },

  rerender() {
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = this.render();
      this.bindEvents();
    }
  },

  bindEvents() {
    document.querySelectorAll('.guide-track-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        this.activeTrackId = tab.getAttribute('data-track');
        this.activeStepIdx = 0;
        this.rerender();
      });
    });

    document.querySelectorAll('.guide-step-card').forEach(card => {
      card.addEventListener('click', () => {
        this.activeStepIdx = parseInt(card.getAttribute('data-step'), 10) || 0;
        this.rerender();
      });
    });

    const prevBtn = document.getElementById('btn-guide-prev');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const trackIdx = this.tracks.findIndex(t => t.id === this.activeTrackId);
        if (this.activeStepIdx > 0) {
          this.activeStepIdx -= 1;
          this.rerender();
        } else if (trackIdx > 0) {
          const prevTrack = this.tracks[trackIdx - 1];
          this.activeTrackId = prevTrack.id;
          this.activeStepIdx = prevTrack.steps.length - 1;
          this.rerender();
        }
      });
    }

    const nextBtn = document.getElementById('btn-guide-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const trackIdx = this.tracks.findIndex(t => t.id === this.activeTrackId);
        const track = this.tracks[trackIdx >= 0 ? trackIdx : 0];
        if (this.activeStepIdx < track.steps.length - 1) {
          this.activeStepIdx += 1;
          this.rerender();
        } else if (trackIdx < this.tracks.length - 1) {
          this.activeTrackId = this.tracks[trackIdx + 1].id;
          this.activeStepIdx = 0;
          this.rerender();
        } else {
          window.location.hash = track.ctaHref;
        }
      });
    }
  },

  unmount() {}
};

window.GuidesView = GuidesView;
