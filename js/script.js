/* Portfolio interactions — keep this file separate from the HTML. */

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');
const navigationLinks = document.querySelectorAll('.nav-link');

// Mobile navigation: open/close the menu and update accessibility state.
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  navigationLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    });
  });
}

// Reveal content when it enters the viewport.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Highlight the navigation item for the section currently in view.
const pageSections = document.querySelectorAll('main section[id]');
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navigationLinks.forEach((link) => {
          const matches = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', matches);
        });
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  pageSections.forEach((section) => sectionObserver.observe(section));
}

// Show or hide the remaining project cards.
const projectsToggle = document.querySelector('#projects-toggle');
const projectsGrid = document.querySelector('.projects-grid');
if (projectsToggle && projectsGrid) {
  projectsToggle.addEventListener('click', () => {
    const expanded = projectsGrid.classList.toggle('expanded');
    projectsToggle.setAttribute('aria-expanded', String(expanded));
    projectsToggle.innerHTML = expanded
      ? 'View Fewer Projects <i class="fa-solid fa-arrow-up"></i>'
      : 'View More Projects <i class="fa-solid fa-arrow-down"></i>';
  });
}


// Project live-page links. Add a real URL to data-live-url in index.html
// for each project that has a published website. Empty URLs stay disabled.
document.querySelectorAll('.project-link-live').forEach((link) => {
  const liveUrl = link.dataset.liveUrl.trim();
  if (liveUrl) {
    link.href = liveUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.removeAttribute('aria-disabled');
    link.removeAttribute('tabindex');
    link.classList.remove('is-unavailable');
    link.removeAttribute('title');
  }
});

// Keep the footer year current.
const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = new Date().getFullYear();
