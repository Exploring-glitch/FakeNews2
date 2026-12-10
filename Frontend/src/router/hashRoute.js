export const ROUTES = {
  root: '/',
  home: '/home',
  history: '/history',
  login: '/login',
  signup: '/signup',
};

export function parseRoute(hash = window.location.hash) {
  const clean = hash.replace(/^#/, '').trim() || '/';
  return clean.startsWith('/') ? clean : `/${clean}`;
}

export function navigate(path) {
  const next = path.startsWith('/') ? path : `/${path}`;
  if (parseRoute() === next) return;
  window.location.hash = next;
}
