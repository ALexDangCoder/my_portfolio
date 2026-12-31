import { flushSync } from 'react-dom';

// Animate a state change with the View Transitions API.
// With an origin ({ x, y }) the new state reveals as a circle from that point; otherwise it crossfades.
// Browsers without the API get a short CSS color fade.
export const transition = (update, origin) => {
  const root = document.documentElement;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return update();

  if (!document.startViewTransition) {
    root.classList.add('color-fade');
    update();
    setTimeout(() => root.classList.remove('color-fade'), 500);
    return;
  }

  if (origin) {
    root.style.setProperty('--vt-x', `${origin.x}px`);
    root.style.setProperty('--vt-y', `${origin.y}px`);
    root.classList.add('vt-circle');
  }
  const vt = document.startViewTransition(() => flushSync(update));
  vt.finished.finally(() => root.classList.remove('vt-circle'));
};

export const centerOf = (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};
