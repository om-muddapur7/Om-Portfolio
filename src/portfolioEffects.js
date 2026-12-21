export function setupPortfolioEffects() {
  const themeStorageKey = 'om-portfolio-theme';
  const listeners = new AbortController();
  const observers = [];
  const themeButton = document.getElementById('theme-toggle');
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const themeRoot = document.documentElement;

  function isDarkTheme() {
    return themeRoot.dataset.theme ? themeRoot.dataset.theme === 'dark' : systemTheme.matches;
  }

  function updateThemeButton() {
    const dark = isDarkTheme();
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
  }

  themeButton.addEventListener('click', () => {
    const theme = isDarkTheme() ? 'light' : 'dark';
    themeRoot.dataset.theme = theme;
    try {
      localStorage.setItem(themeStorageKey, theme);
    } catch {
      // The theme can still be switched for this visit.
    }
    updateThemeButton();
  }, { signal: listeners.signal });
  systemTheme.addEventListener('change', updateThemeButton, { signal: listeners.signal });
  updateThemeButton();

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const element = entry.target;
        if (element.classList.contains('hero-preview')) {
          element.classList.toggle('is-floating', entry.isIntersecting);
          continue;
        }
        if (!entry.isIntersecting) continue;
        element.classList.add(element.classList.contains('timeline') ? 'timeline-arrived' : 'motion-in');
        observer.unobserve(element);
      }
    }, { threshold: .15 });

    observers.push(observer);
    document.querySelectorAll('.hero-preview').forEach(element => observer.observe(element));
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const animated = document.querySelectorAll('.about-copy h2, .stats, .skill-group, .project-card, .timeline, .education-card, .panel, .footer-top');
      animated.forEach(element => observer.observe(element));
    }
  }
  async function refreshGitHubContributionCount() {
    try {
      const response = await fetch('https://github-contributions-api.jogruber.de/v4/om-muddapur7?y=last', {
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) return;
      const { contributions } = await response.json();
      if (!Array.isArray(contributions) || contributions.length < 360 || contributions.length > 370) return;
      if (!contributions.every(day => Number.isSafeInteger(day?.count) && day.count >= 0)) return;
      const total = contributions.reduce((sum, day) => sum + day.count, 0);
      if (listeners.signal.aborted) return;
      document.getElementById('github-contribution-count').textContent = new Intl.NumberFormat('en').format(total);
    } catch {
      // Keep the verified GitHub count visible if the public service is unavailable.
    }
  }
  refreshGitHubContributionCount();

  const typedRole = document.getElementById('typed-role');
  const roleLine = typedRole.closest('.role');
  const roleMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const roles = [
    'Full Stack Developer',
    'React Developer',
    'MERN Stack Developer',
    'Backend Developer',
    'AI Integration Developer',
    'Problem Solver',
  ];
  let roleIndex = 0;
  let letters = roles[0].length;
  let deletingRole = true;
  let roleDelay = 1900;
  let roleTimer = 0;
  let roleVisible = !('IntersectionObserver' in window);

  function advanceRole() {
    const role = roles[roleIndex];
    letters += deletingRole ? -1 : 1;
    typedRole.textContent = role.slice(0, letters);

    if (letters === 0) {
      roleIndex = (roleIndex + 1) % roles.length;
      deletingRole = false;
      roleDelay = 135;
    } else if (letters === role.length) {
      deletingRole = true;
      roleDelay = 1900;
    } else {
      roleDelay = deletingRole ? 40 : 64;
    }
    roleTimer = setTimeout(advanceRole, roleDelay);
  }

  function syncRoleAnimation() {
    clearTimeout(roleTimer);
    const active = roleVisible && !document.hidden && !roleMotion.matches;
    roleLine.classList.toggle('role-typing', active);
    if (active) {
      roleTimer = setTimeout(advanceRole, roleDelay);
    } else if (roleMotion.matches) {
      roleIndex = 0;
      letters = roles[0].length;
      deletingRole = true;
      roleDelay = 1900;
      typedRole.textContent = roles[0];
    }
  }

  if ('IntersectionObserver' in window) {
    const roleObserver = new IntersectionObserver(([entry]) => {
      roleVisible = entry.isIntersecting;
      syncRoleAnimation();
    });
    roleObserver.observe(roleLine);
    observers.push(roleObserver);
  }
  roleMotion.addEventListener('change', syncRoleAnimation, { signal: listeners.signal });
  document.addEventListener('visibilitychange', syncRoleAnimation, { signal: listeners.signal });
  syncRoleAnimation();

  const particleCanvas = document.querySelector('.cursor-particles');
  const particleContext = particleCanvas.getContext('2d');
  const particleMotion = matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)');

  if (particleContext) {
    const particles = [];
    const palette = ['#2997ff', '#66b6ff', '#527bd8'];
    let previousPoint = null;
    let lastEmission = 0;
    let animationFrame = 0;

    function stopParticles() {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      previousPoint = null;
      particles.length = 0;
      particleCanvas.hidden = true;
    }

    function drawParticles(now) {
      particleContext.clearRect(0, 0, innerWidth, innerHeight);
      for (let index = particles.length - 1; index >= 0; index--) {
        const dot = particles[index];
        const age = now - dot.start;
        if (age >= dot.duration) {
          particles.splice(index, 1);
          continue;
        }
        const elapsed = age / 1000;
        const life = 1 - age / dot.duration;
        particleContext.globalAlpha = .42 * life * life;
        particleContext.fillStyle = dot.color;
        particleContext.beginPath();
        particleContext.arc(
          dot.x + dot.dx * elapsed,
          dot.y + dot.dy * elapsed + 55 * elapsed * elapsed,
          dot.radius * (.55 + .45 * life),
          0,
          Math.PI * 2
        );
        particleContext.fill();
      }
      animationFrame = particles.length ? requestAnimationFrame(drawParticles) : 0;
      if (!animationFrame) particleCanvas.hidden = true;
    }

    function followPointer(event) {
      if (!particleMotion.matches || document.hidden || event.pointerType !== 'mouse') return;
      const point = { x: event.clientX, y: event.clientY };
      const previous = previousPoint;
      previousPoint = point;
      if (!previous) return;
      const x = point.x - previous.x;
      const y = point.y - previous.y;
      const distance = Math.hypot(x, y);
      const time = performance.now();
      if (distance < 3 || time - lastEmission < 24) return;
      lastEmission = time;

      for (let index = 0; index < 2; index++) {
        const drift = (Math.random() - .5) * 54;
        particles.push({
          x: point.x,
          y: point.y,
          dx: (-x * 44 - y * drift) / distance,
          dy: (-y * 44 + x * drift) / distance,
          radius: 1.1 + Math.random() * 1.4,
          start: time,
          duration: 250 + Math.random() * 150,
          color: palette[Math.floor(Math.random() * palette.length)],
        });
      }
      if (particles.length > 32) particles.splice(0, particles.length - 32);

      if (!animationFrame) {
        const scale = Math.min(devicePixelRatio || 1, 1.5);
        particleCanvas.width = Math.round(innerWidth * scale);
        particleCanvas.height = Math.round(innerHeight * scale);
        particleContext.setTransform(scale, 0, 0, scale, 0, 0);
        particleCanvas.hidden = false;
        animationFrame = requestAnimationFrame(drawParticles);
      }
    }

    window.addEventListener('pointermove', followPointer, { passive: true, signal: listeners.signal });
    window.addEventListener('resize', stopParticles, { passive: true, signal: listeners.signal });
    window.addEventListener('blur', stopParticles, { signal: listeners.signal });
    particleMotion.addEventListener('change', stopParticles, { signal: listeners.signal });
    document.addEventListener('visibilitychange', stopParticles, { signal: listeners.signal });
    listeners.signal.addEventListener('abort', stopParticles, { once: true });
  }

  return () => {
    listeners.abort();
    observers.forEach(observer => observer.disconnect());
    clearTimeout(roleTimer);
  };
}
