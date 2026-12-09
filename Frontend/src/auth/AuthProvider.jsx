import { useCallback, useMemo, useState } from 'react';
import { AuthContext } from './authContext';
import { clearSession, makeSession, readSession, writeSession } from './session';

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readSession());

  const startSession = useCallback(({ name, email }) => {
    const session = makeSession({ name, email });
    writeSession(session);
    setUser(session);
    return session;
  }, []);

  const login = useCallback(({ email }) => startSession({ email }), [startSession]);

  const signup = useCallback(({ name, email }) => startSession({ name, email }), [startSession]);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, login, signup, logout }), [user, login, signup, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
