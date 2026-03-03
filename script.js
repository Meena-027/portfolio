const glow = document.getElementById('cursorGlow');
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });

  /* ---------- Hamburger ---------- */
  const ham   = document.getElementById('hamburger');
  const menu  = document.getElementById('mobileMenu');

  ham.addEventListener('click', () => {
    ham.classList.toggle('open');
    menu.classList.toggle('open');
  });

  function closeMenu() {
    ham.classList.remove('open');
    menu.classList.remove('open');
  }

  /* ---------- Scroll-reveal ---------- */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.tl-item, .proj-card, .edu-card').forEach((el, i) => {
    el.style.transitionDelay = (i % 3) * 0.12 + 's';
    revealObserver.observe(el);
  });

  /* ---------- Active nav highlight ---------- */
  const sections  = document.querySelectorAll('[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navAnchors.forEach(a => {
      a.style.color = a.getAttribute('href') === '#' + current ? 'var(--accent)' : '';
    });
  }, { passive: true });