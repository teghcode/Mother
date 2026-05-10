/* =============================================
   MOTHERS DAY — script.js
   ============================================= */

/* ── Floating Petals ── */
(function spawnPetals() {
  const container = document.getElementById('petals');
  const symbols = ['🌸', '🌺', '🌷', '🌹', '💐', '🍀', '✿', '❀'];
  const count = 22;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'petal';
    p.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    const size = 14 + Math.random() * 14;
    p.style.cssText = `
      left: ${Math.random() * 100}vw;
      font-size: ${size}px;
      animation-duration: ${8 + Math.random() * 12}s;
      animation-delay: ${Math.random() * 12}s;
    `;
    container.appendChild(p);
  }
})();

/* ── Lightbox ── */
(function initLightbox() {
  const lightbox    = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn    = document.getElementById('lightbox-close');
  const prevBtn     = document.getElementById('lightbox-prev');
  const nextBtn     = document.getElementById('lightbox-next');

  const items = Array.from(document.querySelectorAll('.gallery-item img'));
  let current = 0;

  function open(index) {
    current = index;
    lightboxImg.src = items[current].src;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function navigate(dir) {
    current = (current + dir + items.length) % items.length;
    lightboxImg.style.animation = 'none';
    requestAnimationFrame(() => {
      lightboxImg.style.animation = '';
      lightboxImg.src = items[current].src;
    });
  }

  items.forEach((img, i) => {
    img.parentElement.addEventListener('click', () => open(i));
  });

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', () => navigate(-1));
  nextBtn.addEventListener('click', () => navigate(1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')     close();
    if (e.key === 'ArrowLeft')  navigate(-1);
    if (e.key === 'ArrowRight') navigate(1);
  });
})();

/* ── Intersection Observer for Scroll Reveal ── */
(function scrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.message-card, .video-card, .gallery-item').forEach(el => {
    observer.observe(el);
  });
})();

/* ── Parallax subtle on hero ── */
(function heroParallax() {
  const hero = document.querySelector('.hero-content');
  if (!hero) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    hero.style.transform = `translateY(${y * 0.25}px)`;
    hero.style.opacity = Math.max(0, 1 - y / 500);
  }, { passive: true });
})();
