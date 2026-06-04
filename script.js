/* ============================================
   PERSONAL PORTFOLIO — SCRIPTS
   Custom cursor, GSAP animations, Lenis scroll
   ============================================ */

// ==============================================
// 🔧 USER CONFIG — Edit your info here!
// ==============================================
const CONFIG = {
  name: 'Wilton Wei',
  email: 'weiyitao2023@outlook.com',
  phone: '19924115435',
  wechat: '19924115435',
  socialLinks: {},
};

// Update page title
document.title = CONFIG.name + ' — Portfolio';

// ==============================================
// 🖱️ CUSTOM CURSOR
// ==============================================
(function initCursor() {
  // Disable custom cursor on touch devices
  if ('ontouchstart' in window || window.matchMedia('(pointer: coarse)').matches) {
    const ring = document.querySelector('.cursor-ring');
    const dot = document.querySelector('.cursor-dot');
    const follower = document.querySelector('.cursor-follower');
    if (ring) ring.remove();
    if (dot) dot.remove();
    if (follower) follower.remove();
    return;
  }

  const ring = document.querySelector('.cursor-ring');
  const dot = document.querySelector('.cursor-dot');
  const follower = document.querySelector('.cursor-follower');
  const label = follower?.querySelector('.cursor-label');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let dotX = mouseX;
  let dotY = mouseY;

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dotX = mouseX;
    dotY = mouseY;

    // Dot follows instantly
    dot.style.left = dotX + 'px';
    dot.style.top = dotY + 'px';

    // Follower follows dot instantly
    follower.style.left = dotX + 'px';
    follower.style.top = dotY + 'px';
  });

  // Ring follows with slight delay (smooth)
  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  requestAnimationFrame(animateRing);

  // --- Cursor states on interactive elements ---

  // Links
  document.querySelectorAll('a, .magnetic, .nav-link').forEach(function (el) {
    el.addEventListener('mouseenter', function () {
      ring.classList.add('hover-link');
      dot.classList.add('hover-link');
    });
    el.addEventListener('mouseleave', function () {
      ring.classList.remove('hover-link');
      dot.classList.remove('hover-link');
    });
  });

  // Work cards
  document.querySelectorAll('.work-card').forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      ring.classList.add('hover-card');
      dot.classList.add('hover-card');
      follower.classList.add('active');
      if (label) {
        label.textContent = 'View';
      }
    });
    card.addEventListener('mouseleave', function () {
      ring.classList.remove('hover-card');
      dot.classList.remove('hover-card');
      follower.classList.remove('active');
    });
  });

  // Service tags
  document.querySelectorAll('.service-tag').forEach(function (tag) {
    tag.addEventListener('mouseenter', function () {
      ring.classList.add('hover-link');
      dot.classList.add('hover-link');
    });
    tag.addEventListener('mouseleave', function () {
      ring.classList.remove('hover-link');
      dot.classList.remove('hover-link');
    });
  });
})();


// ==============================================
// 🌟 HERO GLOW — Cursor-following radial glow
// ==============================================
(function initHeroGlow() {
  const glow = document.getElementById('heroGlow');
  if (!glow) return;

  let glowX = window.innerWidth / 2;
  let glowY = window.innerHeight / 2;

  document.addEventListener('mousemove', function (e) {
    glowX = e.clientX;
    glowY = e.clientY;
  });

  function animateGlow() {
    const currentX = parseFloat(glow.style.left) || glowX;
    const currentY = parseFloat(glow.style.top) || glowY;
    const lerpX = currentX + (glowX - currentX) * 0.06;
    const lerpY = currentY + (glowY - currentY) * 0.06;
    glow.style.left = lerpX + 'px';
    glow.style.top = lerpY + 'px';
    requestAnimationFrame(animateGlow);
  }
  requestAnimationFrame(animateGlow);
})();


// ==============================================
// 🖼️ HOVER PREVIEW — floating image on project cards
// ==============================================
(function initHoverPreview() {
  const preview = document.getElementById('hoverPreview');
  const previewImg = document.getElementById('hoverPreviewImg');
  const previewVideo = document.getElementById('hoverPreviewVideo');
  if (!preview || !previewImg || !previewVideo) return;

  let activeCard = null;
  let px = 0;
  let py = 0;
  let currentX = 0;
  let currentY = 0;

  document.querySelectorAll('.work-card[data-hover-img]').forEach(function (card) {
    card.addEventListener('mouseenter', function (e) {
      activeCard = card;
      const videoSrc = card.getAttribute('data-hover-video');
      const imgSrc = card.getAttribute('data-hover-img');

      if (videoSrc) {
        preview.classList.add('show-video');
        previewImg.style.display = 'none';
        previewVideo.style.display = 'block';
        previewVideo.src = videoSrc;
        previewVideo.play().catch(function () {});
      } else {
        preview.classList.remove('show-video');
        previewImg.style.display = 'block';
        previewVideo.style.display = 'none';
        previewVideo.pause();
        if (imgSrc) {
          previewImg.src = imgSrc;
        }
      }

      preview.classList.add('active');
      currentX = e.clientX;
      currentY = e.clientY;
      preview.style.left = currentX + 'px';
      preview.style.top = currentY + 'px';
    });

    card.addEventListener('mousemove', function (e) {
      px = e.clientX;
      py = e.clientY;
    });

    card.addEventListener('mouseleave', function () {
      activeCard = null;
      preview.classList.remove('active');
      previewVideo.pause();
    });
  });

  // RAF loop — smooth trailing follow
  function followCursor() {
    if (activeCard && preview.classList.contains('active')) {
      currentX += (px - currentX) * 0.12;
      currentY += (py - currentY) * 0.12;
      preview.style.left = currentX + 'px';
      preview.style.top = currentY + 'px';
    }
    requestAnimationFrame(followCursor);
  }
  requestAnimationFrame(followCursor);
})();


// ==============================================
// 📜 GSAP + SCROLLTRIGGER ANIMATIONS
// ==============================================
(function initScrollAnimations() {
  // Wait for GSAP to load
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    // Retry after a short delay (CDN might not be loaded yet)
    setTimeout(initScrollAnimations, 200);
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // --- Hero load animation ---
  // Split hero text into individual characters for staggered reveal
  var heroLine = document.querySelector('.hero-line');
  if (heroLine) {
    var text = heroLine.textContent;
    heroLine.textContent = '';
    heroLine.innerHTML = text.split('').map(function (char) {
      return '<span class="hero-char">' + (char === ' ' ? '&nbsp;' : char) + '</span>';
    }).join('');
  }

  var heroTL = gsap.timeline({ delay: 0.4 });
  heroTL
    .fromTo('.hero-char', {
      y: 80,
      opacity: 0,
      rotateX: -40,
      scale: 1.2,
    }, {
      y: 0,
      opacity: 1,
      rotateX: 0,
      scale: 1,
      duration: 0.8,
      stagger: 0.04,
      ease: 'back.out(1.2)',
    })
    .fromTo('.hero-subtitle', {
      y: 30,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: 0.7,
      ease: 'power3.out',
    }, '-=0.3')
    .to('.scroll-indicator', {
      opacity: 1,
      duration: 0.6,
      ease: 'power3.out',
    }, '-=0.2');

  // --- Section headings ---
  document.querySelectorAll('.section-heading').forEach(function (heading) {
    gsap.from(heading, {
      scrollTrigger: {
        trigger: heading,
        start: 'top 90%',
        toggleActions: 'play none none none',
      },
      y: 30,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
    });
  });

  // --- Work cards — staggered fade-in ---
  gsap.from('.work-card', {
    scrollTrigger: {
      trigger: '.works-grid',
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: 'power2.out',
  });

  // --- About section ---
  gsap.from('.about-image-wrapper', {
    scrollTrigger: {
      trigger: '.about-grid',
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
    x: -60,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
  });

  gsap.from('.about-text', {
    scrollTrigger: {
      trigger: '.about-grid',
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
    x: 60,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
  });

  // --- Contact section ---
  gsap.from('.contact-heading', {
    scrollTrigger: {
      trigger: '.contact',
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
    y: 40,
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out',
  });

  gsap.from('.contact-link', {
    scrollTrigger: {
      trigger: '.contact-links',
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
    y: 30,
    opacity: 0,
    duration: 0.7,
    stagger: 0.1,
    ease: 'power2.out',
  });

  // Refresh ScrollTrigger after everything is loaded
  window.addEventListener('load', function () {
    ScrollTrigger.refresh();
  });
})();


// ==============================================
// 🧲 MAGNETIC HOVER EFFECT (Contact links)
// ==============================================
(function initMagnetic() {
  document.querySelectorAll('.magnetic').forEach(function (link) {
    link.addEventListener('mousemove', function (e) {
      const rect = link.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      link.style.transform = 'translate(' + (x * 0.3).toFixed(2) + 'px, ' + (y * 0.3).toFixed(2) + 'px)';
    });

    link.addEventListener('mouseleave', function () {
      link.style.transform = 'translate(0, 0)';
    });
  });
})();


// ==============================================
// 🧭 NAVIGATION SCROLL HANDLING
// ==============================================
(function initNav() {
  const nav = document.getElementById('nav');

  // Scroll-to-section with smooth behavior via Lenis or native
  document.querySelectorAll('.nav-link, .nav-logo').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();

      const target = document.querySelector(href);
      if (!target) return;

      // If Lenis is available, use it for smooth scroll
      if (window.__lenis) {
        window.__lenis.scrollTo(target, { offset: 0, duration: 1.5 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Add blur background on scroll
  let ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(function () {
        if (window.scrollY > 60) {
          nav.classList.add('scrolled');
        } else {
          nav.classList.remove('scrolled');
        }
        ticking = false;
      });
      ticking = true;
    }
  });
})();


// ==============================================
// 🌀 LENIS SMOOTH SCROLL
// ==============================================
(function initLenis() {
  if (typeof Lenis === 'undefined' || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    setTimeout(initLenis, 200);
    return;
  }

  const lenis = new Lenis({
    duration: 1.2,
    easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
    smoothWheel: true,
  });

  window.__lenis = lenis;

  // Bridge Lenis with GSAP ScrollTrigger (ticker-driven, no duplicate RAF)
  gsap.ticker.lagSmoothing(0);
  gsap.ticker.add(function (time) {
    lenis.raf(time * 1000);
  });

  lenis.on('scroll', ScrollTrigger.update);
})();
