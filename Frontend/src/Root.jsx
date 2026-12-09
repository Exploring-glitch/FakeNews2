import { useEffect } from 'react';
import { useHashRoute } from './router/useHashRoute';
import { ROUTES } from './router/hashRoute';
import App from './App';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

const titles = {
  [ROUTES.login]: 'Log in | KnowIT',
  [ROUTES.signup]: 'Create account | KnowIT',
};

export default function Root() {
  const route = useHashRoute();

  useEffect(() => {
    document.title = titles[route] || 'KnowIT | Know Its Truth';
  }, [route]);

  if (route === ROUTES.login) return <LoginPage />;
  if (route === ROUTES.signup) return <SignupPage />;
  return <App />;
}
