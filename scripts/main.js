(function () {

  const cursor = document.querySelector('.cursor');
  const ring = document.querySelector('.cursor-ring');
  let mx = -100, my = -100, rx = -100, ry = -100;

  if (cursor && ring) {
    document.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top  = my + 'px';
    });

    (function animRing() {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(animRing);
    })();

    document.querySelectorAll('a, button, [data-hover]').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('big');
        ring.classList.add('big');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('big');
        ring.classList.remove('big');
      });
    });

    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
      ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      cursor.style.opacity = '1';
      ring.style.opacity = '1';
    });
  }

  const nav = document.querySelector('nav');
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
  }

  const revealEls = document.querySelectorAll('.reveal, .reveal-l, .reveal-r, .reveal-scale');
  if (revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => io.observe(el));
  }

  const heroSection = document.querySelector('.hero');
  const heroTitle   = document.querySelector('.hero-parallax');
  if (heroSection && heroTitle) {
    window.addEventListener('scroll', () => {
      const sy = window.scrollY;
      heroTitle.style.transform = `translateY(${sy * 0.3}px)`;
      heroTitle.style.opacity   = 1 - sy / (heroSection.offsetHeight * 0.8);
    }, { passive: true });
  }

  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCount(e.target);
          cio.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => cio.observe(c));
  }

  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const dur    = 1800;
    const start  = performance.now();
    (function step(now) {
      const progress = Math.min((now - start) / dur, 1);
      const ease     = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.round(ease * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    })(start);
  }

  const filterBtns = document.querySelectorAll('.filter-btn');
  const menuItems  = document.querySelectorAll('.menu-item');
  if (filterBtns.length && menuItems.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;
        menuItems.forEach(item => {
          const show = cat === 'all' || item.dataset.category === cat;
          if (show) {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.94) translateY(16px)';
            item.style.display = '';
            setTimeout(() => {
              item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              item.style.opacity = '1';
              item.style.transform = '';
            }, 20);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.94)';
            setTimeout(() => { item.style.display = 'none'; }, 360);
          }
        });
      });
    });
  }

  const form = document.querySelector('.contact-form');
  if (form) {
    const fields = form.querySelectorAll('.field-input');
    fields.forEach(input => {
      input.addEventListener('focus', () => {
        input.closest('.field-wrap').classList.add('focused');
      });
      input.addEventListener('blur', () => {
        input.closest('.field-wrap').classList.remove('focused');
        if (input.value.trim()) {
          input.closest('.field-wrap').classList.add('filled');
        } else {
          input.closest('.field-wrap').classList.remove('filled');
        }
      });
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;

      form.querySelectorAll('[data-required]').forEach(input => {
        const wrap = input.closest('.field-wrap');
        const err  = wrap.querySelector('.field-error');
        wrap.classList.remove('error');
        if (err) err.textContent = '';

        if (!input.value.trim()) {
          valid = false;
          wrap.classList.add('error');
          if (err) err.textContent = 'Это поле обязательно';
        } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
          valid = false;
          wrap.classList.add('error');
          if (err) err.textContent = 'Введите корректный email';
        }
      });

      if (valid) {
        const btn = form.querySelector('.submit-btn');
        btn.classList.add('success');
        btn.querySelector('.btn-text').textContent = 'Отправлено ✓';
        setTimeout(() => {
          btn.classList.remove('success');
          btn.querySelector('.btn-text').textContent = 'Отправить сообщение';
          form.reset();
          fields.forEach(i => i.closest('.field-wrap').classList.remove('filled'));
        }, 3000);
      }
    });
  }

  const setActiveLink = () => {
    const path = window.location.pathname;
    document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
      const href = a.getAttribute('href') || '';
      const clean = (s) => s.replace(/^.*\//, '').replace(/\.html$/, '') || 'index';
      const current = clean(path);
      const target  = clean(href);
      a.classList.toggle('active', current === target);
    });
  };
  setActiveLink();

})();
