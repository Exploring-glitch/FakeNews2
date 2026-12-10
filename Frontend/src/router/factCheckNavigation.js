import { navigate, ROUTES } from './hashRoute';

const TARGET_SELECTOR = '[data-fact-check]';
const MAX_FRAMES = 90;

/**
 * Send the visitor to the homepage fact-check tool and bring it into view.
 * The tool already lives on the Home page, so there is no separate route to add.
 */
export function goToFactCheck() {
  navigate(ROUTES.home);

  let frames = 0;

  const findTarget = () => {
    const target = document.querySelector(TARGET_SELECTOR);

    if (target) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      target.focus?.({ preventScroll: true });
      return;
    }

    if (frames < MAX_FRAMES) {
      frames += 1;
      window.requestAnimationFrame(findTarget);
    }
  };

  window.requestAnimationFrame(findTarget);
}
