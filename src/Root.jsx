import { useHashRoute } from './router/useHashRoute';
import { ROUTES } from './router/hashRoute';
import App from './App';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

export default function Root() {
  const route = useHashRoute();

  if (route === ROUTES.login) return <LoginPage />;
  if (route === ROUTES.signup) return <SignupPage />;
  return <App />;
}
