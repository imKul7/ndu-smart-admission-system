import { $all } from '../utils/dom.js';

export default function initDropdowns() {
  $all('[data-dropdown-trigger]').forEach((button) => {
    button.addEventListener('click', () => {
      const panel = button.nextElementSibling;
      if (panel) {
        panel.hidden = !panel.hidden;
      }
    });
  });
}
