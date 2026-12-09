const STORAGE_KEY = 'knowit.session.v1';

function normalizeName(name, email) {
  const trimmed = typeof name === 'string' ? name.trim() : '';
  if (trimmed) return trimmed;
  return email.split('@')[0] || 'Truth-seeker';
}

export function makeSession({ name, email }) {
  const cleanEmail = email.trim().toLowerCase();
  return {
    name: normalizeName(name, cleanEmail),
    email: cleanEmail,
    createdAt: new Date().toISOString(),
  };
}

export function readSession() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.email !== 'string' || !parsed.email.includes('@')) {
      return null;
    }

    return {
      name: typeof parsed.name === 'string' && parsed.name.trim() ? parsed.name : parsed.email.split('@')[0],
      email: parsed.email,
      createdAt: parsed.createdAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function writeSession(session) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Storage can be unavailable (private mode). The in-memory session still works.
  }
}

export function clearSession() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage failures.
  }
}
