/* ==========================================================================
   VELORA SPA — Interaction layer
   ========================================================================== */

(function () {
  'use strict';

  /* ----- Sticky nav ----- */
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav__toggle');

  const onScroll = () => {
    if (!nav) return;
    if (window.scrollY > 80) nav.classList.add('nav--scrolled');
    else nav.classList.remove('nav--scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toggle) {
    toggle.addEventListener('click', () => nav.classList.toggle('is-open'));
  }

  /* ----- Reveal on scroll ----- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-img');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-in'));
  }

  /* ----- FAQ accordion ----- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', () => {
      const open = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item.is-open').forEach(i => {
        i.classList.remove('is-open');
        const ans = i.querySelector('.faq-a');
        if (ans) ans.style.maxHeight = '0px';
      });
      if (!open) {
        item.classList.add('is-open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* ----- Testimonial carousel ----- */
  const slides = document.querySelectorAll('[data-testimonial]');
  if (slides.length) {
    let idx = 0;
    const show = (i) => {
      slides.forEach((s, n) => s.style.display = n === i ? 'block' : 'none');
    };
    show(0);
    const next = document.querySelector('.testimonial-nav .next');
    const prev = document.querySelector('.testimonial-nav .prev');
    if (next) next.addEventListener('click', () => { idx = (idx + 1) % slides.length; show(idx); });
    if (prev) prev.addEventListener('click', () => { idx = (idx - 1 + slides.length) % slides.length; show(idx); });

    setInterval(() => { idx = (idx + 1) % slides.length; show(idx); }, 7500);
  }

  /* ----- Gallery lightbox ----- */
  const box = document.getElementById('lightbox');
  const boxImg = document.querySelector('#lightbox img');
  const closeBtn = document.querySelector('.lightbox__close');
  document.querySelectorAll('.masonry__item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img || !box || !boxImg) return;
      boxImg.src = img.dataset.full || img.src;
      box.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  });
  if (closeBtn) closeBtn.addEventListener('click', () => {
    box.classList.remove('is-open');
    document.body.style.overflow = '';
  });
  if (box) box.addEventListener('click', (e) => {
    if (e.target === box) {
      box.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && box && box.classList.contains('is-open')) {
      box.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  });

  /* ----- Booking form ----- */
  const form = document.querySelector('form[data-booking]');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get('name') || 'Guest';
      const service = data.get('service') || 'Signature Treatment';
      const date = data.get('date') || '';
      const message = `Hello Velora, I'd like to book a ${service} for ${name}${date ? ' on ' + date : ''}. Please confirm availability.`;
      const encoded = encodeURIComponent(message);
      // Simulated booking confirmation then WhatsApp handover
      const note = form.querySelector('.form__note');
      if (note) {
        note.textContent = 'Thank you. Redirecting you to WhatsApp to confirm your reservation…';
        note.style.display = 'block';
      }
      setTimeout(() => {
        window.open(`https://wa.me/919999999999?text=${encoded}`, '_blank');
        form.reset();
        if (note) setTimeout(() => { note.style.display = 'none'; }, 4000);
      }, 900);
    });
  }

  /* ----- Current year ----- */
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

})();
