/**
 * SmartKisan Web Platform - Login View
 */

const LoginView = {
  render() {
    return `
      <div class="auth-wrapper">
        <div class="auth-card-container">
          
          <!-- Left Hero Pane -->
          <div class="auth-hero-pane">
            <div>
              <div class="hero-brand">
                <div class="brand-icon">🌱</div>
                <span>SmartKisan</span>
              </div>
              <div class="hero-tagline">
                India's Next-Generation IoT & AI Precision Agriculture Platform
              </div>
            </div>

            <ul class="hero-highlights">
              <li>
                <span class="icon">⚡</span>
                <div>
                  <strong>Live Pump Automation</strong>
                  <p style="opacity: 0.85; font-size: 13px;">Instant telemetry, run logs, and direct IoT power control via MQTT.</p>
                </div>
              </li>
              <li>
                <span class="icon">🗺️</span>
                <div>
                  <strong>GIS Farm Mapping</strong>
                  <p style="opacity: 0.85; font-size: 13px;">Satellite parcels, crop boundaries, and live water ripple pulse indicators.</p>
                </div>
              </li>
              <li>
                <span class="icon">🤖</span>
                <div>
                  <strong>Intelligent Scheduling</strong>
                  <p style="opacity: 0.85; font-size: 13px;">Weather-aware soil irrigation schedules with full bilingual voice support.</p>
                </div>
              </li>
            </ul>

            <div class="hero-footer">
              SmartKisan Portal v${CONFIG.APP_VERSION} • Secure Agrarian Cloud
            </div>
          </div>

          <!-- Right Form Pane -->
          <div class="auth-form-pane">
            <div class="auth-header">
              <h2 class="auth-title">Farmer Login</h2>
              <p class="auth-subtitle">Sign in with your email, username, or registered mobile</p>
            </div>

            <!-- Error Alert Banner -->
            <div id="login-error-alert" class="auth-error-alert" style="display: none;" role="alert">
              <span class="alert-icon">⚠️</span>
              <span id="login-error-message">Invalid credentials</span>
            </div>

            <form id="login-form">
              <div class="form-group">
                <label class="form-label" for="login-identifier">Email, Username, or Phone</label>
                <div class="input-container">
                  <span class="input-icon">👤</span>
                  <input 
                    type="text" 
                    id="login-identifier" 
                    class="form-input" 
                    placeholder="e.g. ramesh@smartkisan.in or ramesh_punjab" 
                    required 
                    autocomplete="username"
                  />
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="login-password">Password</label>
                <div class="input-container">
                  <span class="input-icon">🔒</span>
                  <input 
                    type="password" 
                    id="login-password" 
                    class="form-input" 
                    placeholder="Enter your password" 
                    required 
                    autocomplete="current-password"
                  />
                  <button type="button" class="toggle-password" id="btn-toggle-pwd" aria-label="Toggle password visibility">
                    👁️
                  </button>
                </div>
              </div>

              <div class="form-options">
                <label class="checkbox-label">
                  <input type="checkbox" id="login-remember" checked />
                  <span>Remember me</span>
                </label>
                <a href="javascript:void(0)" id="link-forgot-pwd" style="font-size: 13px;">Forgot password?</a>
              </div>

              <button type="submit" class="btn-primary" id="btn-login-submit">
                <span>Sign In to Dashboard</span>
                <span>→</span>
              </button>
            </form>

            <div class="auth-switch">
              Don't have an account yet? 
              <a href="#/register">Register your Farm</a>
            </div>
          </div>

        </div>

        <!-- Forgot Password / OTP Reset Modal -->
        <div id="modal-forgot-pwd" class="modal-overlay" style="display: none; position: fixed; inset: 0; background: rgba(15, 23, 42, 0.55); z-index: 2000; align-items: center; justify-content: center; padding: 16px;">
          <div class="modal-content" style="max-width: 440px; width: 100%; background: #FFFFFF; border-radius: 14px; padding: 26px; box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25); border: 1px solid var(--border);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
              <h3 style="margin: 0; font-size: 18px; color: var(--text-main);">🔐 Reset Password via OTP</h3>
              <button type="button" id="btn-close-forgot-modal" style="background: transparent; border: none; font-size: 18px; cursor: pointer; color: var(--text-muted);">✕</button>
            </div>
            <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 16px;">
              Enter your registered email address to receive a one-time reset code.
            </p>
            <div id="forgot-error-alert" class="auth-error-alert" style="display: none;" role="alert">
              <span class="alert-icon">⚠️</span>
              <span id="forgot-error-message"></span>
            </div>

            <form id="forgot-request-form">
              <div class="form-group">
                <label class="form-label" for="forgot-email">Registered Email Address</label>
                <div class="input-container">
                  <span class="input-icon">✉️</span>
                  <input type="email" id="forgot-email" class="form-input" placeholder="e.g. ramesh@smartkisan.in" required />
                </div>
              </div>
              <button type="submit" class="btn-primary" id="btn-send-reset-code">Send Reset OTP</button>
            </form>

            <form id="forgot-verify-form" style="display: none;">
              <div class="form-group">
                <label class="form-label" for="forgot-otp">6-Digit OTP Code</label>
                <div class="input-container">
                  <span class="input-icon">🔑</span>
                  <input type="text" id="forgot-otp" class="form-input" placeholder="Enter OTP code" required />
                </div>
              </div>
              <div class="form-group">
                <label class="form-label" for="forgot-new-password">New Password</label>
                <div class="input-container">
                  <span class="input-icon">🔒</span>
                  <input type="password" id="forgot-new-password" class="form-input" placeholder="Minimum 6 characters" required />
                </div>
              </div>
              <div style="display: flex; gap: 10px;">
                <button type="button" class="btn-outline" id="btn-forgot-back" style="width: auto; padding: 10px 16px;">Back</button>
                <button type="submit" class="btn-primary" id="btn-confirm-reset">Reset Password</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
  },

  mount() {
    const form = document.getElementById('login-form');
    const identifierInput = document.getElementById('login-identifier');
    const passwordInput = document.getElementById('login-password');
    const rememberCheckbox = document.getElementById('login-remember');
    const togglePwdBtn = document.getElementById('btn-toggle-pwd');
    const forgotPwdLink = document.getElementById('link-forgot-pwd');
    const submitBtn = document.getElementById('btn-login-submit');
    const errorAlert = document.getElementById('login-error-alert');
    const errorMessage = document.getElementById('login-error-message');

    // Restore remembered identifier if saved previously
    const savedIdentifier = localStorage.getItem('smartkisan_remembered_identifier');
    if (savedIdentifier && identifierInput) {
      identifierInput.value = savedIdentifier;
      if (rememberCheckbox) rememberCheckbox.checked = true;
    }

    const showError = (msg) => {
      if (errorMessage) errorMessage.textContent = msg;
      if (errorAlert) {
        errorAlert.style.display = 'flex';
        errorAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      if (window.showToast) {
        window.showToast(msg, 'error');
      }
    };

    const hideError = () => {
      if (errorAlert) errorAlert.style.display = 'none';
    };

    // Toggle Password Visibility
    if (togglePwdBtn && passwordInput) {
      togglePwdBtn.addEventListener('click', () => {
        const isPassword = passwordInput.getAttribute('type') === 'password';
        passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
        togglePwdBtn.textContent = isPassword ? '🙈' : '👁️';
      });
    }

    // Forgot Password Modal Flow
    const forgotModal = document.getElementById('modal-forgot-pwd');
    const closeForgotBtn = document.getElementById('btn-close-forgot-modal');
    const forgotReqForm = document.getElementById('forgot-request-form');
    const forgotVerifyForm = document.getElementById('forgot-verify-form');
    const forgotEmailInput = document.getElementById('forgot-email');
    const forgotOtpInput = document.getElementById('forgot-otp');
    const forgotNewPwdInput = document.getElementById('forgot-new-password');
    const forgotErrBox = document.getElementById('forgot-error-alert');
    const forgotErrMsg = document.getElementById('forgot-error-message');
    const sendCodeBtn = document.getElementById('btn-send-reset-code');
    const confirmResetBtn = document.getElementById('btn-confirm-reset');
    const backForgotBtn = document.getElementById('btn-forgot-back');

    const showForgotError = (msg) => {
      if (forgotErrMsg) forgotErrMsg.textContent = msg;
      if (forgotErrBox) forgotErrBox.style.display = 'flex';
    };

    const hideForgotError = () => {
      if (forgotErrBox) forgotErrBox.style.display = 'none';
    };

    if (forgotPwdLink && forgotModal) {
      forgotPwdLink.addEventListener('click', () => {
        hideForgotError();
        if (forgotReqForm) forgotReqForm.style.display = 'block';
        if (forgotVerifyForm) forgotVerifyForm.style.display = 'none';
        if (identifierInput && identifierInput.value.includes('@') && forgotEmailInput) {
          forgotEmailInput.value = identifierInput.value.trim();
        }
        forgotModal.style.display = 'flex';
      });
    }

    if (closeForgotBtn && forgotModal) {
      closeForgotBtn.addEventListener('click', () => {
        forgotModal.style.display = 'none';
      });
    }

    if (forgotModal) {
      forgotModal.addEventListener('click', (e) => {
        if (e.target === forgotModal) forgotModal.style.display = 'none';
      });
    }

    if (backForgotBtn) {
      backForgotBtn.addEventListener('click', () => {
        hideForgotError();
        if (forgotReqForm) forgotReqForm.style.display = 'block';
        if (forgotVerifyForm) forgotVerifyForm.style.display = 'none';
      });
    }

    if (forgotReqForm) {
      forgotReqForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        hideForgotError();
        const email = forgotEmailInput.value.trim();
        if (!email) {
          showForgotError('Please enter your registered email.');
          return;
        }
        try {
          sendCodeBtn.disabled = true;
          sendCodeBtn.textContent = 'Sending OTP...';
          await API.auth.requestCode(email, 'reset');
          window.showToast('If this email is registered, a reset OTP has been sent.', 'success');
          forgotReqForm.style.display = 'none';
          forgotVerifyForm.style.display = 'block';
        } catch (err) {
          showForgotError(err.message || 'Could not send reset code.');
        } finally {
          sendCodeBtn.disabled = false;
          sendCodeBtn.textContent = 'Send Reset OTP';
        }
      });
    }

    if (forgotVerifyForm) {
      forgotVerifyForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        hideForgotError();
        const email = forgotEmailInput.value.trim();
        const code = forgotOtpInput.value.trim();
        const newPassword = forgotNewPwdInput.value;
        if (!code || newPassword.length < 6) {
          showForgotError('Enter the OTP code and a new password (min 6 chars).');
          return;
        }
        try {
          confirmResetBtn.disabled = true;
          confirmResetBtn.textContent = 'Resetting...';
          const res = await API.auth.resetPassword(email, code, newPassword);
          if (res.token && res.user) {
            Auth.setSession(res.token, res.user);
            forgotModal.style.display = 'none';
            window.showToast('Password updated and logged in!', 'success');
            window.location.hash = '#/dashboard';
          } else {
            forgotModal.style.display = 'none';
            window.showToast('Password reset successful. Please sign in.', 'success');
          }
        } catch (err) {
          showForgotError(err.message || 'Invalid or expired OTP code.');
        } finally {
          confirmResetBtn.disabled = false;
          confirmResetBtn.textContent = 'Reset Password';
        }
      });
    }

    // Form Submit
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        hideError();

        const identifier = identifierInput.value.trim();
        const password = passwordInput.value;
        const rememberMe = rememberCheckbox ? rememberCheckbox.checked : false;

        if (!identifier || !password) {
          showError('Please enter both your identifier (email/username) and password.');
          return;
        }

        try {
          submitBtn.disabled = true;
          submitBtn.innerHTML = '<span class="auth-spinner"></span> <span>Verifying credentials...</span>';

          const res = await Auth.login(identifier, password);

          // Handle Remember Me persistence
          if (rememberMe) {
            localStorage.setItem('smartkisan_remembered_identifier', identifier);
          } else {
            localStorage.removeItem('smartkisan_remembered_identifier');
          }

          window.showToast(`Welcome back, ${res.user.name || 'Farmer'}!`, 'success');
          window.location.hash = '#/dashboard';
        } catch (err) {
          const displayErr = err.message || 'Login failed. Please check your credentials.';
          showError(displayErr);
        } finally {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>Sign In to Dashboard</span> <span>→</span>';
        }
      });
    }
  },

  unmount() {
    // Cleanup if necessary
  }
};

window.LoginView = LoginView;
