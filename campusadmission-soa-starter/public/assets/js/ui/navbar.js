import { $, $all } from '../utils/dom.js';

export default function initNavbar() {
  const navbar = $('[data-navbar]');
  const toggleButton = $('[data-nav-toggle]');
  const mobilePanel = $('[data-nav-mobile]');
  const currentPage = document.body.dataset.page;

  function updateNavbarOnScroll() {
    if (!navbar) return;

    if (window.scrollY > 24) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }
  }

  if (toggleButton && mobilePanel) {
    toggleButton.addEventListener('click', () => {
      toggleButton.classList.toggle('is-open');
      mobilePanel.classList.toggle('is-open');
    });

    $all('[data-nav-mobile] a').forEach((link) => {
      link.addEventListener('click', () => {
        toggleButton.classList.remove('is-open');
        mobilePanel.classList.remove('is-open');
      });
    });
  }

  $all('[data-nav-page]').forEach((link) => {
    if (link.dataset.navPage === currentPage) {
      link.classList.add('is-active');
    }
  });

  updateNavbarOnScroll();
  window.addEventListener('scroll', updateNavbarOnScroll);
}