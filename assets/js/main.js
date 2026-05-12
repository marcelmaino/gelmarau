/* ==========================================================================
   GEL Marau - Motion System
   GSAP + ScrollTrigger + Lenis para scroll suave
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Lenis - Scroll Suave ---------- */
  let lenis = null;
  if (window.Lenis && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 1.4,
      lerp: 0.085,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 5000));
      window.gsap.ticker.lagSmoothing(0);
    }

    window.lenis = lenis;
  }

  /* ---------- Loader ---------- */
  const loader = document.querySelector('[data-loader]');
  if (loader) {
    if (window.gsap) {
      const bar = loader.querySelector('.gel-loader-bar');
      const text = loader.querySelector('[data-loader-text]');
      const tl = window.gsap.timeline({
        onComplete: () => {
          loader.style.pointerEvents = 'none';
          if (lenis) lenis.start();
          document.body.classList.remove('no-scroll');
          window.dispatchEvent(new Event('gel:loaded'));
        }
      });

      if (lenis) lenis.stop();
      document.body.classList.add('no-scroll');

      tl.to(bar, { width: '100%', duration: 1.2, ease: 'power2.inOut' })
        .to(text, { opacity: 0, y: -10, duration: 0.4, ease: 'power2.out' }, '-=0.2')
        .to(loader, { yPercent: -100, duration: 1.0, ease: 'expo.inOut' }, '-=0.1')
        .set(loader, { display: 'none' });
    } else {
      loader.style.display = 'none';
    }
  } else {
    window.dispatchEvent(new Event('gel:loaded'));
  }

  /* ---------- Navbar - estado scroll ---------- */
  const nav = document.querySelector('[data-nav]');
  if (nav) {
    const onScroll = () => {
      if (window.scrollY > 30) nav.classList.add('is-scrolled');
      else nav.classList.remove('is-scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mega Menu ---------- */
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const megaMenu = document.querySelector('[data-mega-menu]');
  if (menuToggle && megaMenu) {
    let isOpen = false;
    const links = megaMenu.querySelectorAll('.mega-menu-link, [data-menu-meta]');

    const openMenu = () => {
      isOpen = true;
      menuToggle.classList.add('is-open');
      megaMenu.classList.add('is-open');
      document.body.classList.add('no-scroll');
      if (lenis) lenis.stop();
      if (window.gsap) {
        window.gsap.fromTo(links,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: 'expo.out', delay: 0.2 }
        );
      }
    };

    const closeMenu = () => {
      isOpen = false;
      menuToggle.classList.remove('is-open');
      megaMenu.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
      if (lenis) lenis.start();
    };

    menuToggle.addEventListener('click', () => isOpen ? closeMenu() : openMenu());
    megaMenu.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => setTimeout(closeMenu, 100))
    );
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) closeMenu();
    });
  }

  /* ---------- Animações de Scroll com GSAP ---------- */
  if (window.gsap && window.ScrollTrigger) {
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    const start = () => {
      // fade-up
      gsap.utils.toArray('[data-anim="fade-up"]').forEach((el) => {
        const delay = parseFloat(el.dataset.delay || 0);
        gsap.fromTo(el,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 1.1, delay, ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 92%', toggleActions: 'play none none none', once: true }
          }
        );
      });

      // fade-in
      gsap.utils.toArray('[data-anim="fade-in"]').forEach((el) => {
        gsap.fromTo(el, { opacity: 0 }, {
          opacity: 1, duration: 1.4, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true }
        });
      });

      // reveal (mask up text)
      gsap.utils.toArray('[data-anim="reveal"]').forEach((wrap) => {
        const inner = wrap.children;
        gsap.fromTo(inner, { y: '110%' }, {
          y: '0%', duration: 1.2, stagger: 0.08, ease: 'expo.out',
          scrollTrigger: { trigger: wrap, start: 'top 92%', once: true }
        });
      });

      // stagger children
      gsap.utils.toArray('[data-stagger]').forEach((parent) => {
        const children = parent.querySelectorAll('[data-stagger-item]');
        if (!children.length) return;
        gsap.fromTo(children,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 1, stagger: 0.08, ease: 'expo.out',
            scrollTrigger: { trigger: parent, start: 'top 92%', toggleActions: 'play none none none', once: true }
          }
        );
      });

      // imagem com zoom on enter
      gsap.utils.toArray('[data-anim="scale-img"]').forEach((wrap) => {
        const img = wrap.querySelector('img');
        if (!img) return;
        gsap.fromTo(img, { scale: 1.18 }, {
          scale: 1, duration: 1.6, ease: 'expo.out',
          scrollTrigger: { trigger: wrap, start: 'top 92%', once: true }
        });
      });

      // parallax
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || 0.2);
        gsap.fromTo(el, { yPercent: -speed * 50 }, {
          yPercent: speed * 50, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true }
        });
      });

      // SplitText sem plugin: reveal letras palavra por palavra
      gsap.utils.toArray('[data-words]').forEach((el) => {
        if (el.dataset.wordsProcessed) return;
        el.dataset.wordsProcessed = '1';
        const text = el.textContent.trim();
        const words = text.split(' ');
        el.innerHTML = words.map(w =>
          `<span style="display:inline-block;overflow:hidden;line-height:0.95;vertical-align:top;"><span class="w-inner" style="display:inline-block;will-change:transform;">${w}&nbsp;</span></span>`
        ).join('');
        const inners = el.querySelectorAll('.w-inner');
        gsap.fromTo(inners, { yPercent: 110 }, {
          yPercent: 0, duration: 1.1, stagger: 0.04, ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 92%', toggleActions: 'play none none none', once: true }
        });
      });

      // Linhas verticais animadas
      gsap.utils.toArray('[data-line]').forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.4,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 90%' }
        });
      });

      // Counters
      gsap.utils.toArray('[data-counter]').forEach((el) => {
        const target = parseFloat(el.dataset.counter);
        const decimals = parseInt(el.dataset.decimals || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2.2,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = obj.val.toFixed(decimals).replace('.', ',');
          },
          scrollTrigger: { trigger: el, start: 'top 88%' }
        });
      });

      // Hero parallax background
      gsap.utils.toArray('[data-hero-bg]').forEach((el) => {
        gsap.to(el, {
          yPercent: 30,
          ease: 'none',
          scrollTrigger: { trigger: el.closest('section') || el, start: 'top top', end: 'bottom top', scrub: 0.5 }
        });
      });

      // pin sticky horizontal mini-marquee opcional
      gsap.utils.toArray('[data-pin-section]').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top top',
          end: '+=80%',
          pin: true,
          pinSpacing: true,
        });
      });

      ScrollTrigger.refresh();
      setTimeout(() => ScrollTrigger.refresh(), 200);
      setTimeout(() => ScrollTrigger.refresh(), 800);
    };

    let started = false;
    const safeStart = () => {
      if (started) return;
      started = true;
      start();
    };

    if (loader) {
      window.addEventListener('gel:loaded', safeStart, { once: true });
      setTimeout(safeStart, 4000);
    } else {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', safeStart);
      } else { safeStart(); }
    }
  }

  /* ---------- Hero - intro animation ---------- */
  const runHeroIntro = () => {
    if (!window.gsap) return;
    const heroEl = document.querySelector('[data-hero]');
    if (!heroEl) return;
    if (heroEl.dataset.heroPlayed) return;
    heroEl.dataset.heroPlayed = '1';

    const tl = window.gsap.timeline();
    const reveals = heroEl.querySelectorAll('[data-hero-reveal] > *');
    const fades = heroEl.querySelectorAll('[data-hero-fade]');
    const img = heroEl.querySelector('[data-hero-img]');

    if (img) {
      tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0);
    }
    if (reveals.length) {
      tl.fromTo(reveals,
        { yPercent: 110 },
        { yPercent: 0, duration: 1.2, stagger: 0.08, ease: 'expo.out' },
        0.1
      );
    }
    if (fades.length) {
      tl.fromTo(fades,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.08, ease: 'expo.out' },
        0.6
      );
    }
  };
  window.addEventListener('gel:loaded', runHeroIntro);
  setTimeout(runHeroIntro, 3000);

  /* ---------- Scroll para âncoras com Lenis ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          if (lenis) lenis.scrollTo(target, { offset: -80, duration: 1.4 });
          else target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  /* ---------- Cursor magnético em alvos específicos ---------- */
  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    const strength = 0.25;
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      if (window.gsap) {
        window.gsap.to(el, { x: x * strength, y: y * strength, duration: 0.6, ease: 'power3.out' });
      }
    });
    el.addEventListener('mouseleave', () => {
      if (window.gsap) {
        window.gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' });
      }
    });
  });

  /* ---------- Year placeholder ---------- */
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

})();
