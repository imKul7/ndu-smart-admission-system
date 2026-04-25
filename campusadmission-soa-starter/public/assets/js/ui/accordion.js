import { $all } from '../utils/dom.js';

export default function initAccordion() {
  $all('[data-accordion-button]').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('[data-accordion-item]');
      const body = item?.querySelector('[data-accordion-body]');
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      if (body) {
        body.hidden = expanded;
      }
    });
  });
}
