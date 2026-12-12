
// Mobile nav toggle
document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => mobileNav.classList.toggle('hidden'));
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.add('hidden')));
  }

  // Navbar shrink on scroll
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 16) navbar.classList.add('nav--shrink');
    else navbar.classList.remove('nav--shrink');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Reveal on scroll (IntersectionObserver)
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Hero parallax for shapes
  const shapes = document.getElementById('shapes');
  if (shapes) {
    window.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 12;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      shapes.style.transform = `translate(${x}px, ${y}px)`;
    }, { passive: true });
  }
});
