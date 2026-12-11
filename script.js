/* =========================================================
   LeanWin landing page — interactions
   ========================================================= */

(function () {
  'use strict';

  /* ---------- live taskbar clock ---------- */

  var clockEl = document.getElementById('clock');
  var dateEl = document.getElementById('date');
  var timeFmt = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
  var dateFmt = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  function tick() {
    var now = new Date();
    if (clockEl) clockEl.textContent = timeFmt.format(now);
    if (dateEl) dateEl.textContent = dateFmt.format(now);
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- toast ---------- */

  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function toast(message, duration) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, duration || 3600);
  }

  /* ---------- reveal on scroll ----------
     A scroll sweep instead of IntersectionObserver, so content skipped by a
     fast scrollbar drag or an anchor jump still becomes visible. */

  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var revealQueued = false;

  function revealSweep() {
    revealQueued = false;
    var line = window.innerHeight * 0.92;
    reveals = reveals.filter(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < line) {
        el.classList.add('is-in');
        return false;
      }
      return true;
    });
  }

  function queueReveal() {
    if (revealQueued) return;
    revealQueued = true;
    window.requestAnimationFrame(revealSweep);
  }

  revealSweep();
  window.addEventListener('scroll', queueReveal, { passive: true });
  window.addEventListener('resize', queueReveal);
  window.addEventListener('load', queueReveal);

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function () {
      setTimeout(queueReveal, 80);
      setTimeout(queueReveal, 650);
    });
  });

  /* ---------- copy helper ---------- */

  function copyText(text, okMessage) {
    function done() { toast(okMessage || 'Copied ✅', 2600); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); }
    catch (e) { toast('Could not copy automatically — please copy it manually.', 4000); }
    document.body.removeChild(ta);
  }

  var copyCli = document.getElementById('copyCli');
  if (copyCli) {
    copyCli.addEventListener('click', function () {
      var code = document.getElementById('cliCode');
      if (!code) return;
      copyText(code.innerText.replace(/\u00a0/g, ' '), 'Commands copied ✅');
    });
  }

  var copyHash = document.getElementById('copyHash');
  if (copyHash) {
    copyHash.addEventListener('click', function () {
      var hash = document.getElementById('hashValue');
      if (!hash) return;
      copyText(hash.textContent.trim(), 'SHA-256 copied ✅');
    });
  }

  /* ---------- download feedback ---------- */

  var downloadBtn = document.getElementById('downloadBtn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', function () {
      toast('Downloading LeanWinSetup.exe — thanks for using LeanWin 👋', 4200);
    });
  }

  document.querySelectorAll('.portable-link').forEach(function (link) {
    link.addEventListener('click', function () {
      toast('Downloading the portable LeanWin.exe 📦', 3600);
    });
  });

  /* ---------- decorative window controls ---------- */

  var fakeClose = document.getElementById('fakeClose');
  var heroWindow = document.querySelector('.hero-window');
  if (fakeClose && heroWindow) {
    fakeClose.addEventListener('click', function () {
      heroWindow.classList.remove('shake');
      void heroWindow.offsetWidth;
      heroWindow.classList.add('shake');
      toast("This site won't close 😄 — your download is still up top.", 3600);
    });
  }

  /* ---------- start menu ---------- */

  var startBtn = document.getElementById('startBtn');
  var startMenu = document.getElementById('startMenu');

  function setStart(open) {
    if (!startBtn || !startMenu) return;
    startMenu.classList.toggle('is-open', open);
    startMenu.setAttribute('aria-hidden', String(!open));
    startBtn.setAttribute('aria-expanded', String(open));
  }

  if (startBtn && startMenu) {
    startBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setStart(!startMenu.classList.contains('is-open'));
    });

    document.addEventListener('click', function (e) {
      if (!startMenu.classList.contains('is-open')) return;
      if (startMenu.contains(e.target) || startBtn.contains(e.target)) return;
      setStart(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setStart(false);
    });

    startMenu.querySelectorAll('[data-close-start]').forEach(function (link) {
      link.addEventListener('click', function () { setStart(false); });
    });
  }

  /* ---------- taskbar search (decorative) ---------- */

  var fakeSearch = document.querySelector('.tb-search');
  if (fakeSearch) {
    fakeSearch.addEventListener('click', function () {
      toast('The search box is just for show 😄 — use the links above or GitHub.', 3400);
    });
  }
})();
