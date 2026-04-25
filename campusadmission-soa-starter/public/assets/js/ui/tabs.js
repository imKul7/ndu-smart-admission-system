import { $all } from '../utils/dom.js';

export default function initTabs() {
  $all('[data-tab-group]').forEach((group) => {
    const buttons = $all('[data-tab-button]', group);
    const panels = $all('[data-tab-panel]', group);

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const target = button.dataset.tabButton;
        buttons.forEach((item) => item.classList.remove('is-active'));
        panels.forEach((panel) => {
          panel.hidden = panel.dataset.tabPanel !== target;
        });
        button.classList.add('is-active');
      });
    });
  });
}
