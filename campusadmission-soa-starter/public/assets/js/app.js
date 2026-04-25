import initNavbar from './ui/navbar.js';
import initDropdowns from './ui/dropdown.js';
import initTabs from './ui/tabs.js';
import initAccordion from './ui/accordion.js';

import initHomePage from './pages/home.js';
import initAuthPage, { initAuthBackend } from './pages/auth.js';
import initDashboardPage from './pages/dashboard.js';
import initFormPage from './pages/form.js';
import initAdminPage from './pages/admin.js';
import initFaqPage from './pages/faq.js';

import { logoutUser } from './utils/session.js';

const pageInitializers = {
  home: initHomePage,
  login: initAuthPage,
  register: initAuthPage,
  applicantDashboard: initDashboardPage,
  registrationForm: initFormPage,
  documentUpload: initFormPage,
  payment: initFormPage,
  selectionResult: initDashboardPage,
  adminDashboard: initAdminPage,
  applicantDetail: initAdminPage,
  reports: initAdminPage,
  faq: initFaqPage
};

function initFadeIn() {
  const elements = document.querySelectorAll('.fade-in');

  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, {
    threshold: 0.15
  });

  elements.forEach((el) => {
    el.classList.add('animate-ready');
    observer.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  initNavbar();
  initDropdowns();
  initTabs();
  initAccordion();
  // initFadeIn();

  const logoutButton = document.querySelector('[data-logout]');

  if (logoutButton) {
    logoutButton.addEventListener('click', logoutUser);
  }

  const yearTargets = document.querySelectorAll('[data-current-year]');
  yearTargets.forEach((node) => {
    node.textContent = new Date().getFullYear();
  });

  const pageName = document.body.dataset.page;

  if (pageName && pageInitializers[pageName]) {
    await pageInitializers[pageName]();
  }

  if (pageName === 'login' || pageName === 'register') {
    initAuthBackend();
  }
});