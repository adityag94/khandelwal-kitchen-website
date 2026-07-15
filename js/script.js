document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');
navToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});
siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Live menu search
const searchInput = document.getElementById('menuSearch');
const dishes = Array.from(document.querySelectorAll('.dish'));
const sections = Array.from(document.querySelectorAll('.menu-section'));
const noResults = document.getElementById('noResults');
const legend = document.getElementById('legend');

searchInput.addEventListener('input', () => {
  const term = searchInput.value.trim().toLowerCase();
  let anyVisible = false;

  sections.forEach((section) => {
    let sectionHasMatch = false;
    section.querySelectorAll('.dish').forEach((dish) => {
      const text = dish.textContent.toLowerCase();
      const match = term === '' || text.includes(term);
      dish.hidden = !match;
      if (match) sectionHasMatch = true;
    });
    section.hidden = !sectionHasMatch;
    if (sectionHasMatch) anyVisible = true;
  });

  noResults.hidden = anyVisible || term === '';
  legend.style.display = term === '' ? '' : 'none';
});

// Highlight active category in the sticky nav while scrolling
const categoryLinks = Array.from(document.querySelectorAll('.category-scroll a'));
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const id = entry.target.getAttribute('id');
      const link = categoryLinks.find((a) => a.getAttribute('href') === `#${id}`);
      if (!link) return;
      if (entry.isIntersecting) {
        categoryLinks.forEach((a) => a.classList.remove('active'));
        link.classList.add('active');
      }
    });
  },
  { rootMargin: '-140px 0px -70% 0px' }
);
sections.forEach((section) => observer.observe(section));

// Back to top button
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 500);
});
