export const ROUTES = {
  root: '/',
  home: '/home',
  news: '/news',
  history: '/history',
  about: '/about',
  premium: '/premium',
  verificationResult: '/verification-result',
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

export function newsArticlePath(slug) {
  return `${ROUTES.news}/${slug}`;
}

export function matchNewsArticle(route) {
  const prefix = `${ROUTES.news}/`;
  if (!route.startsWith(prefix)) return null;
  const slug = route.slice(prefix.length).replace(/\/+$/, '');
  return slug && !slug.includes('/') ? decodeURIComponent(slug) : null;
}
