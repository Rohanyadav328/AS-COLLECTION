const navbar = document.querySelector('.navbar');
const menuToggle = document.querySelector('.menu-toggle');
const navPanel = document.querySelector('.nav-panel');
const brandLink = document.querySelector('.brand');
const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
const sections = Array.from(document.querySelectorAll('main section[id]'));

const setScrolledState = () => {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }
};

const closeMenu = () => {
  if (!navPanel || !menuToggle) return;

  navPanel.classList.remove('is-open');
  menuToggle.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
};

const setActiveLink = () => {
  const offset = 140;
  let activeId = 'home';

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= offset && rect.bottom > offset) {
      activeId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${activeId}`;
    link.classList.toggle('active', isActive);
  });
};

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navPanel.classList.toggle('is-open');
    menuToggle.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('menu-open', isOpen);
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', closeMenu);
});

if (brandLink) {
  brandLink.addEventListener('click', closeMenu);
}

window.addEventListener('resize', () => {
  if (window.innerWidth > 900) {
    closeMenu();
  }
});
window.addEventListener('scroll', () => {
  setScrolledState();
  setActiveLink();
}, { passive: true });
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMenu();
  }
});

setScrolledState();
setActiveLink();
