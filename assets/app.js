(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('icon-sun');
  const moonIcon = document.getElementById('icon-moon');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (sunIcon && moonIcon) {
      sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
      moonIcon.style.display = theme === 'dark' ? 'none' : 'block';
    }
  }

  const mediaQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  const saved = localStorage.getItem('cyberwei-theme');
  const initialTheme = saved || (mediaQuery && mediaQuery.matches ? 'dark' : 'light');
  applyTheme(initialTheme);

  if (mediaQuery && mediaQuery.addEventListener) {
    mediaQuery.addEventListener('change', (e) => {
      if (!localStorage.getItem('cyberwei-theme')) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      localStorage.setItem('cyberwei-theme', next);
      applyTheme(next);
    });
  }

  // Toast helper
  const toast = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  // Copy email buttons
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = 'avicii922@outlook.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('已复制邮箱：' + email);
      } catch {
        window.location.href = 'mailto:' + email;
      }
    });
  });

  // Lightbox preview (images & muted loop videos)
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxVideo = document.getElementById('lightbox-video');
  const lightboxCap = document.getElementById('lightbox-caption');

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.removeAttribute('src');
      lightboxVideo.style.display = 'none';
    }
    lightboxImg.style.display = 'block';
    lightboxImg.src = src;
    lightboxImg.alt = caption || '';
    if (lightboxCap) lightboxCap.textContent = caption || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function openVideoLightbox(src, caption) {
    if (!lightbox || !lightboxVideo) return;
    if (lightboxImg) lightboxImg.style.display = 'none';
    lightboxVideo.style.display = 'block';
    lightboxVideo.src = src;
    lightboxVideo.currentTime = 0;
    lightboxVideo.muted = true;
    lightboxVideo.play().catch(() => {});
    if (lightboxCap) lightboxCap.textContent = caption || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.removeAttribute('src');
    }
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(el.getAttribute('data-lightbox'), el.getAttribute('data-caption'));
    });
  });

  document.querySelectorAll('[data-lightbox-video]').forEach((el) => {
    el.addEventListener('click', () => {
      openVideoLightbox(el.getAttribute('data-lightbox-video'), el.getAttribute('data-caption'));
    });
  });

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
})();
