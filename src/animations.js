// Register GSAP ScrollTrigger when the CDN library is available.
if (typeof window.gsap === 'object' && typeof window.ScrollTrigger === 'object') {
  window.gsap.registerPlugin(window.ScrollTrigger);
}

// Ambient Cursor Glow Follow
const cursorGlow = document.getElementById('cursor-glow');
if (cursorGlow) {
  window.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  });
}

// 3D Tilt Effect for Cards
function attachTiltEffect(elements) {
  elements.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

// Scroll Reveal Animations
function initScrollAnimations() {
  if (typeof window.gsap !== 'object') {
    document.querySelectorAll('.reveal').forEach((section) => section.classList.add('revealed'));
    attachTiltEffect(document.querySelectorAll('.tilt-card'));
    return;
  }

  window.gsap.utils.toArray('.reveal').forEach((section) => {
    window.gsap.fromTo(
      section,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          once: true
        }
      }
    );
  });

  attachTiltEffect(document.querySelectorAll('.tilt-card'));
}
