import { $all } from '../utils/dom.js';

export default function initHomePage() {
  $all('[data-count-to]').forEach((element) => {
    const target = Number(element.dataset.countTo || 0);
    let current = 0;
    const step = Math.max(1, Math.floor(target / 40));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      element.textContent = new Intl.NumberFormat('id-ID').format(current);
    }, 24);
  });
}
