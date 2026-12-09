import { useEffect, useState } from 'react';
import { parseRoute } from './hashRoute';

/**
 * Minimal hash router so the static GitHub Pages build stays deep-link friendly.
 */
export function useHashRoute() {
  const [route, setRoute] = useState(() => parseRoute());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return route;
}
