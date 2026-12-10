import { useEffect } from 'react';
import { useHashRoute } from './router/useHashRoute';
import { matchNewsArticle, navigate, ROUTES } from './router/hashRoute';
import App from './App';
import AboutPage from './pages/AboutPage';
import HistoryPage from './pages/HistoryPage';
import LoginPage from './pages/LoginPage';
import NewsArticlePage from './pages/NewsArticlePage';
import NewsPage from './pages/NewsPage';
import PremiumPage from './pages/PremiumPage';
import SignupPage from './pages/SignupPage';
import VerificationResultPage from './pages/VerificationResultPage';
import { getNewsArticleBySlug } from './data/newsData';
import { useAuth } from './auth/useAuth';

const titles = {
  [ROUTES.root]: 'Log in | KnowIT',
  [ROUTES.login]: 'Log in | KnowIT',
  [ROUTES.signup]: 'Create account | KnowIT',
  [ROUTES.home]: 'Home | KnowIT',
  [ROUTES.news]: 'News | KnowIT',
  [ROUTES.history]: 'History | KnowIT',
  [ROUTES.about]: 'About Us | KnowIT',
  [ROUTES.premium]: 'Go Premium | KnowIT',
  [ROUTES.verificationResult]: 'Verification Result | KnowIT',
};

export default function Root() {
  const route = useHashRoute();
  const { user } = useAuth();
  const articleSlug = matchNewsArticle(route);
  const article = articleSlug ? getNewsArticleBySlug(articleSlug) : null;

  useEffect(() => {
    if (articleSlug) {
      document.title = article ? `${article.headline} | KnowIT` : 'Story not found | KnowIT';
    } else {
      document.title = titles[route] || 'KnowIT | Know Its Truth';
    }

    // Opening the site always starts at the login page for signed-out visitors.
    if (route === ROUTES.root) {
      navigate(user ? ROUTES.home : ROUTES.login);
    } else if (
      (route === ROUTES.home ||
        route === ROUTES.history ||
        route === ROUTES.news ||
        route === ROUTES.about ||
        route === ROUTES.premium ||
        route === ROUTES.verificationResult ||
        articleSlug) &&
      !user
    ) {
      // Home, news, history and about are private: signed-out visitors are sent to login.
      navigate(ROUTES.login);
    }
  }, [article, articleSlug, route, user]);

  if (route === ROUTES.about && user) return <AboutPage />;
  if (route === ROUTES.premium && user) return <PremiumPage />;
  if (route === ROUTES.verificationResult && user) return <VerificationResultPage />;
  if (route === ROUTES.history && user) return <HistoryPage />;
  if (route === ROUTES.news && user) return <NewsPage />;
  if (articleSlug && user) return <NewsArticlePage slug={articleSlug} />;
  if (route === ROUTES.home && user) return <App />;
  if (route === ROUTES.signup) return <SignupPage />;
  return <LoginPage />;
}
