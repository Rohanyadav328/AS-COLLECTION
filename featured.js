// =========================================================
// FEATURED COLLECTIONS SECTION
// =========================================================

const cards = document.querySelectorAll('.collection-card');

const revealCards = () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('is-visible');
          }, index * 140);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  cards.forEach((card) => observer.observe(card));
};

if ('IntersectionObserver' in window) {
  revealCards();
} else {
  cards.forEach((card) => card.classList.add('is-visible'));
}
