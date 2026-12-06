(() => {
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  // The hero tag: fill the year row and punch this month + this year.
  const years = document.querySelectorAll('#years span');
  years.forEach((el, i) => { el.textContent = String(year + i); if (i === 0) el.classList.add('hole'); });
  const months = document.querySelectorAll('#months span');
  if (months[month - 1]) months[month - 1].classList.add('hole');

  const tag = document.getElementById('tag');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (tag) {
    if (still) {
      tag.classList.add('punched');
    } else {
      // Play the swing + punch when the tag is actually on screen (below the fold on phones).
      const play = () => {
        tag.classList.add('swing');
        setTimeout(() => tag.classList.add('punched'), 1500);
      };
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          if (entries.some((e) => e.isIntersecting)) { io.disconnect(); play(); }
        }, { threshold: 0.45 });
        io.observe(tag);
      } else {
        play();
      }
    }
  }


  // Compact bar (desktop) and contact dock (phone) appear once the hero's own buttons scroll away.
  const cta = document.querySelector('.hero-actions');
  const bars = [document.getElementById('minibar'), document.getElementById('dock')].filter(Boolean);
  if (cta && bars.length) {
    let shown = null, queued = false;
    const update = () => {
      queued = false;
      const show = cta.getBoundingClientRect().bottom < 0;
      if (show === shown) return;
      shown = show;
      document.body.classList.toggle('scrolled', show);
      bars.forEach((bar) => { bar.inert = !show; });
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  const y = document.getElementById('year');
  if (y) y.textContent = String(year);

  // Equipment tags: flip front <-> back; hide the face that is turned away.
  document.querySelectorAll('.ptag').forEach((btn) => {
    const front = btn.querySelector('.face--front');
    const back = btn.querySelector('.face--back');
    const sync = () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      front.setAttribute('aria-hidden', open ? 'true' : 'false');
      back.setAttribute('aria-hidden', open ? 'false' : 'true');
    };
    sync();
    btn.addEventListener('click', () => {
      btn.setAttribute('aria-expanded', btn.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
      sync();
    });
  });
})();
