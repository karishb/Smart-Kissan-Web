/**
 * SmartKisan Web Platform - Account Security & Multi-User Operators View (P1)
 * Route: #/account
 */

const AccountView = {
  operators: [],

  render() {
    const user = (window.Auth && Auth.getUser()) || {};
    const esc = window.escapeHtml || ((v) => String(v ?? ''));

    return `
      <div class="page-container">
        <div class="dashboard-header">
          <div>
            <h1 class="welcome-title"><span>🔐 Account Security &amp; Farm Operator Delegation</span></h1>
            <p class="welcome-subtitle">Manage your profile, password sessions, and Landowner → Operator pump access controls</p>
          </div>
        </div>

        <div class="dashboard-grid" style="grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 20px;">
          <!-- Profile & Credentials Card -->
          <div class="dash-panel" style="padding: 24px;">
            <h3 style="margin: 0 0 14px; font-size: 16px;">👤 Farmer Account Details</h3>
            <form id="form-account-profile">
              <div class="form-group">
                <label class="form-label">Full Name *</label>
                <input type="text" id="acc-name" class="form-input" value="${esc(user.name || '')}" required />
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Username</label>
                  <input type="text" id="acc-username" class="form-input" value="${esc(user.username || '')}" placeholder="e.g. ramesh_punjab" />
                </div>
                <div class="form-group">
                  <label class="form-label">10-Digit Mobile</label>
                  <input type="tel" id="acc-phone" class="form-input" value="${esc(user.phone || '')}" placeholder="e.g. 9876543210" />
                </div>
              </div>
              <button type="submit" class="btn-primary" style="width: auto; padding: 10px 20px;">Save Account Details</button>
            </form>

            <hr style="border: none; border-top: 1px solid var(--border); margin: 22px 0;" />

            <h3 style="margin: 0 0 14px; font-size: 16px;">🔑 Change Password &amp; Session Control</h3>
            <form id="form-change-password">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Current Password</label>
                  <input type="password" id="acc-cur-pwd" class="form-input" required />
                </div>
                <div class="form-group">
                  <label class="form-label">New Password (6+ chars)</label>
                  <input type="password" id="acc-new-pwd" class="form-input" minlength="6" maxlength="128" required />
                </div>
              </div>
              <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                <button type="submit" class="btn-primary" style="width: auto; padding: 9px 18px;">Update Password</button>
                <button type="button" id="btn-logout-all-devices" class="btn-nav-secondary" style="padding: 9px 14px;">🛡️ Revoke All Sessions</button>
                <button type="button" id="btn-delete-my-account" class="btn-nav-secondary" style="padding: 9px 14px; color: #DC2626; border-color: #FECACA;">🗑️ Delete Account</button>
              </div>
            </form>
          </div>

          <!-- Multi-User Landowner -> Operator Access Card -->
          <div class="dash-panel" style="padding: 24px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; flex-wrap: wrap; gap: 8px;">
              <div>
                <h3 style="margin: 0; font-size: 16px;">👥 Landowner → Operator Access</h3>
                <p style="margin: 4px 0 0; font-size: 12px; color: var(--text-muted);">Grant farm workers pump access while retaining Landowner Override Lock</p>
              </div>
            </div>

            <form id="form-add-operator" style="background: var(--bg-card-subtle); padding: 14px; border-radius: 10px; border: 1px solid var(--border); margin-bottom: 16px;">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Operator Name *</label>
                  <input type="text" id="op-name" class="form-input" placeholder="e.g. Suresh (Field Operator)" required />
                </div>
                <div class="form-group">
                  <label class="form-label">Operator Email *</label>
                  <input type="email" id="op-email" class="form-input" placeholder="e.g. suresh@farm.in" required />
                </div>
              </div>
              <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap; margin-bottom: 10px; font-size: 12px;">
                <label style="display: flex; align-items: center; gap: 6px; cursor: pointer;">
                  <input type="checkbox" id="op-can-control" checked /> Can Switch Pumps ON/OFF
                </label>
                <label style="display: flex; align-items: center; gap: 6px; cursor: pointer;">
                  <input type="checkbox" id="op-can-schedule" /> Can Edit Schedules
                </label>
              </div>
              <button type="submit" class="btn-primary" style="width: auto; padding: 8px 16px; font-size: 13px;">+ Invite Farm Operator</button>
            </form>

            <div id="operators-list-container" style="display: flex; flex-direction: column; gap: 10px;">
              <div style="color: var(--text-muted); font-size: 13px; text-align: center; padding: 16px;">Loading delegated operators...</div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  async mount() {
    this.bindForms();
    await this.loadOperators();
  },

  async loadOperators() {
    const container = document.getElementById('operators-list-container');
    if (!container || !window.API?.auth?.getOperators) return;
    try {
      const res = await API.auth.getOperators();
      this.operators = res.operators || [];
      const esc = window.escapeHtml || ((v) => String(v ?? ''));

      if (!this.operators.length) {
        container.innerHTML = `<div style="padding: 20px; text-align: center; color: var(--text-muted); border: 1px dashed var(--border); border-radius: 8px; font-size: 13px;">No farm operators added yet. Invite an operator above to delegate field pump operations.</div>`;
        return;
      }

      container.innerHTML = this.operators.map((op) => `
        <div style="border: 1px solid var(--border); border-radius: 10px; padding: 12px 14px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
          <div>
            <div style="font-weight: 700; font-size: 14px;">${esc(op.operator_name)}</div>
            <div style="font-size: 12px; color: var(--text-muted);">${esc(op.operator_email)} • ${op.can_control ? 'Control ON/OFF' : 'Read-Only'}${op.can_schedule ? ' + Schedules' : ''}</div>
            ${op.owner_override_lock ? `<div style="font-size: 11px; color: #DC2626; font-weight: 700; margin-top: 3px;">🔒 Landowner Override Lock Active</div>` : ''}
          </div>
          <div style="display: flex; gap: 6px; align-items: center;">
            <button type="button" class="btn-nav-secondary btn-toggle-op-lock" data-op-id="${esc(op.id)}" data-locked="${op.owner_override_lock ? '1' : '0'}" style="padding: 6px 10px; font-size: 11px;">
              ${op.owner_override_lock ? '🔓 Unlock' : '🔒 Override Lock'}
            </button>
            <button type="button" class="btn-nav-secondary btn-remove-op" data-op-id="${esc(op.id)}" style="padding: 6px 10px; font-size: 11px; color: #DC2626; border-color: #FECACA;">Remove</button>
          </div>
        </div>
      `).join('');

      container.querySelectorAll('.btn-toggle-op-lock').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-op-id');
          const curLocked = btn.getAttribute('data-locked') === '1';
          try {
            await API.auth.updateOperator(id, { ownerOverrideLock: !curLocked });
            window.showToast(curLocked ? 'Operator lock released' : 'Landowner override lock enabled', 'info');
            await this.loadOperators();
          } catch (err) {
            window.showToast(`Error: ${err.message}`, 'error');
          }
        });
      });

      container.querySelectorAll('.btn-remove-op').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-op-id');
          if (!window.confirm('Revoke access for this farm operator?')) return;
          try {
            await API.auth.removeOperator(id);
            window.showToast('Operator access revoked', 'success');
            await this.loadOperators();
          } catch (err) {
            window.showToast(`Error: ${err.message}`, 'error');
          }
        });
      });
    } catch (e) {
      container.innerHTML = `<div style="color: var(--danger); font-size: 13px;">Could not load operators list.</div>`;
    }
  },

  bindForms() {
    const profForm = document.getElementById('form-account-profile');
    if (profForm) {
      profForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
          const res = await API.auth.updateAccount({
            name: document.getElementById('acc-name')?.value.trim(),
            username: document.getElementById('acc-username')?.value.trim(),
            phone: document.getElementById('acc-phone')?.value.trim() || undefined,
          });
          if (res?.user && window.Auth) {
            Auth.setSession(Auth.getToken(), res.user);
          }
          window.showToast('Account profile updated!', 'success');
        } catch (err) {
          window.showToast(`Update failed: ${err.message}`, 'error');
        }
      });
    }

    const pwdForm = document.getElementById('form-change-password');
    if (pwdForm) {
      pwdForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
          const res = await API.auth.changePassword(
            document.getElementById('acc-cur-pwd')?.value,
            document.getElementById('acc-new-pwd')?.value
          );
          if (res?.token && window.Auth) {
            Auth.setSession(res.token, Auth.getUser());
          }
          pwdForm.reset();
          window.showToast('Password changed and old sessions revoked!', 'success');
        } catch (err) {
          window.showToast(`Password error: ${err.message}`, 'error');
        }
      });
    }

    const logoutAllBtn = document.getElementById('btn-logout-all-devices');
    if (logoutAllBtn) {
      logoutAllBtn.addEventListener('click', async () => {
        if (!window.confirm('Sign out across all devices immediately?')) return;
        try {
          await API.auth.logoutAll();
          window.showToast('All active sessions revoked.', 'info');
          Auth.logout();
        } catch (err) {
          window.showToast(`Failed: ${err.message}`, 'error');
        }
      });
    }

    const delAccBtn = document.getElementById('btn-delete-my-account');
    if (delAccBtn) {
      delAccBtn.addEventListener('click', async () => {
        if (!window.confirm('Permanently delete your SmartKisan account and all farm records? This cannot be undone.')) return;
        try {
          await API.auth.deleteAccount();
          window.showToast('Account deleted cleanly.', 'info');
          Auth.logout();
        } catch (err) {
          window.showToast(`Delete failed: ${err.message}`, 'error');
        }
      });
    }

    const opForm = document.getElementById('form-add-operator');
    if (opForm) {
      opForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
          await API.auth.addOperator({
            name: document.getElementById('op-name')?.value.trim(),
            email: document.getElementById('op-email')?.value.trim(),
            canControl: document.getElementById('op-can-control')?.checked !== false,
            canSchedule: document.getElementById('op-can-schedule')?.checked === true,
          });
          opForm.reset();
          window.showToast('Farm operator delegated successfully!', 'success');
          await this.loadOperators();
        } catch (err) {
          window.showToast(`Error: ${err.message}`, 'error');
        }
      });
    }
  },

  unmount() {}
};

window.AccountView = AccountView;
