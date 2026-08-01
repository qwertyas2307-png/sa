/* =========================================================
   LOGIN.JS — page controller for login.html
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // already authenticated this session? skip straight to dashboard
  if(sessionStorage.getItem('love_admin_auth') === 'true'){
    window.location.href = 'dashboard.html';
    return;
  }

  const form = document.getElementById('login-form');
  const input = document.getElementById('password-input');
  const errorEl = document.getElementById('login-error');
  const settings = LoveData.getSettings();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if(input.value === settings.adminPassword){
      sessionStorage.setItem('love_admin_auth', 'true');
      window.location.href = 'dashboard.html';
    } else {
      errorEl.textContent = 'Password salah, coba lagi ya.';
      input.value = '';
      input.focus();
    }
  });
});
