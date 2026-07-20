// =========================================================
// HERO SECTION INTERACTIONS
// =========================================================

const heroElements = document.querySelectorAll('.hero-animate');
const heroImage = document.querySelector('.hero-image-animate');
const revealElements = document.querySelectorAll('.reveal-fade');
const counters = document.querySelectorAll('.stat-number[data-target]');
const galleryCards = document.querySelectorAll('.gallery-card');
const lightbox = document.querySelector('.gallery-lightbox');
const lightboxImage = document.querySelector('.gallery-lightbox img');
const closeButton = document.querySelector('.gallery-close');
const prevButton = document.querySelector('.gallery-prev');
const nextButton = document.querySelector('.gallery-next');
let currentGalleryIndex = 0;
let galleryImages = [];

const animateCounter = (element) => {
  const target = Number(element.dataset.target || 0);
  if (!target) return;

  const suffix = element.textContent.includes('%') ? '%' : '';
  const duration = 1200;
  const startTime = performance.now();

  const step = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.floor(progress * target);
    element.textContent = `${value}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      element.textContent = `${target}${suffix}`;
    }
  };

  requestAnimationFrame(step);
};

const placeholderMap = {
  0: { label: 'Store Front', color: 'linear-gradient(135deg, #24120f, #6f3d35)' },
  1: { label: 'Interior', color: 'linear-gradient(135deg, #2b2230, #6b4c6b)' },
  2: { label: 'Interior', color: 'linear-gradient(135deg, #2c2422, #7f6751)' },
  3: { label: 'T-Shirts', color: 'linear-gradient(135deg, #2a2437, #845e58)' },
  4: { label: 'Cargo Collection', color: 'linear-gradient(135deg, #251c25, #5e3f5d)' },
  5: { label: 'Billing Counter', color: 'linear-gradient(135deg, #241d1d, #5c3d3d)' }
};

const setImageWithFallback = (img, index) => {
  const placeholder = placeholderMap[index] || placeholderMap[0];
  img.addEventListener('error', () => {
    img.src = '';
    img.alt = placeholder.label;
    img.style.background = placeholder.color;
    img.style.objectFit = 'cover';
    img.setAttribute('data-fallback', 'true');
  });
};

const openGalleryImage = (index) => {
  if (!galleryImages.length) return;

  currentGalleryIndex = index;
  const currentImage = galleryImages[currentGalleryIndex];
  lightboxImage.src = currentImage.src;
  lightboxImage.alt = currentImage.alt;

  if (currentImage.dataset.fallback === 'true') {
    lightboxImage.style.background = placeholderMap[currentGalleryIndex]?.color || placeholderMap[0].color;
    lightboxImage.style.objectFit = 'cover';
  } else {
    lightboxImage.style.background = '';
    lightboxImage.style.objectFit = 'contain';
  }

  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
};

const closeGalleryImage = () => {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};

const showPreviousImage = () => {
  const nextIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
  openGalleryImage(nextIndex);
};

const showNextImage = () => {
  const nextIndex = (currentGalleryIndex + 1) % galleryImages.length;
  openGalleryImage(nextIndex);
};

const setupGallery = () => {
  galleryImages = Array.from(galleryCards).map((card) => {
    const img = card.querySelector('img');
    if (!img) return null;
    setImageWithFallback(img, Array.from(galleryCards).indexOf(card));
    return img;
  }).filter(Boolean);

  galleryCards.forEach((card, index) => {
    card.addEventListener('click', () => openGalleryImage(index));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openGalleryImage(index);
      }
    });
  });

  closeButton?.addEventListener('click', closeGalleryImage);
  prevButton?.addEventListener('click', showPreviousImage);
  nextButton?.addEventListener('click', showNextImage);

  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeGalleryImage();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox?.classList.contains('is-open')) return;

    if (event.key === 'Escape') {
      closeGalleryImage();
    } else if (event.key === 'ArrowLeft') {
      showPreviousImage();
    } else if (event.key === 'ArrowRight') {
      showNextImage();
    }
  });
};

const revealOnScroll = () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');

          if (entry.target.classList.contains('stat-number')) {
            animateCounter(entry.target);
          }

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  heroElements.forEach((element) => observer.observe(element));

  revealElements.forEach((element) => observer.observe(element));
  counters.forEach((counter) => observer.observe(counter));

  if (heroImage) {
    observer.observe(heroImage);
  }
};

if ('IntersectionObserver' in window) {
  revealOnScroll();
  setupGallery();
} else {
  heroElements.forEach((element) => element.classList.add('is-visible'));
  revealElements.forEach((element) => element.classList.add('is-visible'));
  counters.forEach((counter) => {
    counter.textContent = `${counter.dataset.target || 0}${counter.textContent.includes('%') ? '%' : ''}`;
  });
  setupGallery();

  if (heroImage) {
    heroImage.classList.add('is-visible');
  }
}
