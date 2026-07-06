/* ===================================================================
   SMRITIKANA CHATTERJEE — PORTFOLIO SCRIPT
   Handles: sticky nav + active link, mobile menu, dark/light toggle,
   typing animation, scroll-reveal, animated counters, cursor glow,
   back-to-top, contact form (client-side validation + demo submit)
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Active link highlighting (declared early — used by onScroll) ---------- */
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const navAnchors = Array.from(document.querySelectorAll('.nav-link'));

  function updateActiveLink(){
    const scrollPos = window.scrollY + window.innerHeight * 0.35;
    let currentId = sections[0] && sections[0].id;

    for (const sec of sections){
      if (sec.offsetTop <= scrollPos) currentId = sec.id;
    }

    navAnchors.forEach(a => {
      a.classList.toggle('active-link', a.getAttribute('href') === `#${currentId}`);
    });
  }

  /* ---------- Sticky navbar shadow on scroll ---------- */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  function onScroll(){
    const scrolled = window.scrollY > 12;
    navbar.classList.toggle('scrolled', scrolled);
    backToTop.classList.toggle('visible', window.scrollY > 480);
    updateActiveLink();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Mobile menu ---------- */
  const navBurger = document.getElementById('navBurger');
  const navLinksEl = document.getElementById('navLinks');

  navBurger.addEventListener('click', () => {
    navLinksEl.classList.toggle('open');
    navBurger.classList.toggle('open');
  });

  navLinksEl.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinksEl.classList.remove('open');
    });
  });

  /* ---------- Dark / Light mode toggle ---------- */
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const root = document.documentElement;

  function applyTheme(theme){
    if (theme === 'dark'){
      root.setAttribute('data-theme', 'dark');
      themeIcon.className = 'fa-solid fa-sun';
    } else {
      root.removeAttribute('data-theme');
      themeIcon.className = 'fa-solid fa-moon';
    }
  }

  // In-memory preference (no localStorage per artifact environment rules);
  // falls back to the user's OS-level preference on load.
  let currentTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  applyTheme(currentTheme);

  themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(currentTheme);
  });

  /* ---------- Typing animation in hero ---------- */
  const typedTextEl = document.getElementById('typedText');
  const roles = [
    'MCA Student',
    'Software Developer',
    'React.js Developer',
    'Problem Solver'
  ];
  let roleIndex = 0, charIndex = 0, deleting = false;

  function typeLoop(){
    const current = roles[roleIndex];

    if (!deleting){
      charIndex++;
      typedTextEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length){
        deleting = true;
        setTimeout(typeLoop, 1500);
        return;
      }
    } else {
      charIndex--;
      typedTextEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0){
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(typeLoop, deleting ? 45 : 85);
  }
  typeLoop();

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll('[data-aos]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const delay = entry.target.dataset.aosDelay || 0;
        setTimeout(() => entry.target.classList.add('in-view'), Number(delay));
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => {
    el.classList.add('aos-ready'); // only hide once JS is confirmed running
    revealObserver.observe(el);
  });

  /* ---------- Animated counters (About stats) ---------- */
  const counters = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const decimal = el.dataset.decimal;       // optional fractional suffix, e.g. "03" -> 9.03
      const suffix = el.dataset.suffix || '';   // optional trailing character, e.g. "+"
      const duration = 900;
      const start = performance.now();

      function step(now){
        const progress = Math.min((now - start) / duration, 1);
        const current = target * progress;
        el.textContent = decimal ? current.toFixed(2) : Math.floor(current) + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = decimal ? `${target}.${decimal}` : `${target}${suffix}`;
      }
      requestAnimationFrame(step);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.4 });

  counters.forEach(c => counterObserver.observe(c));

  /* ---------- Cursor glow (desktop only) ---------- */
  const cursorGlow = document.getElementById('cursorGlow');
  const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (supportsHover){
    window.addEventListener('mousemove', (e) => {
      cursorGlow.classList.add('active');
      cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    });
    document.addEventListener('mouseleave', () => cursorGlow.classList.remove('active'));
  }

  /* ---------- Contact form (client-side demo handler) ---------- */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const message = document.getElementById('cf-message').value.trim();

    if (!name || !email || !message){
      formStatus.textContent = 'Please fill in all required fields.';
      formStatus.style.color = '#E05353';
      return;
    }

    // No backend is wired up yet — replace this block with a real submit
    // (e.g. fetch() to your API, or a service like Formspree/EmailJS).
    formStatus.style.color = 'var(--accent-dark)';
    formStatus.textContent = `Thanks, ${name.split(' ')[0]}! Your message has been captured locally — connect a backend (e.g. Formspree) to deliver it to your inbox.`;
    contactForm.reset();
  });

});
