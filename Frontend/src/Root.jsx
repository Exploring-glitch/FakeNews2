import { useEffect } from 'react';
import { useHashRoute } from './router/useHashRoute';
import { navigate, ROUTES } from './router/hashRoute';
import App from './App';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import { useAuth } from './auth/useAuth';

const titles = {
  [ROUTES.root]: 'Log in | KnowIT',
  [ROUTES.login]: 'Log in | KnowIT',
  [ROUTES.signup]: 'Create account | KnowIT',
};

export default function Root() {
  const route = useHashRoute();
  const { user } = useAuth();

  useEffect(() => {
    document.title = titles[route] || 'KnowIT | Know Its Truth';

    // Opening the site always starts at the login page for signed-out visitors.
    if (route === ROUTES.root) {
      navigate(user ? ROUTES.home : ROUTES.login);
    } else if (route === ROUTES.home && !user) {
      // The home page is private: signed-out visitors are sent to login.
      navigate(ROUTES.login);
    }
  }, [route, user]);

  if (route === ROUTES.home && user) return <App />;
  if (route === ROUTES.signup) return <SignupPage />;
  return <LoginPage />;
}
