// Demo-only account for the UI tests; not a real credential.
export const DEMO_EMAIL = 'demo@mobileci.test';
export const DEMO_PASSWORD = 'demo1234';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin(email: string, password: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Email is required';
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return 'Enter a valid email';
  }
  if (!password) {
    return 'Password is required';
  }
  if (password.length < 6) {
    return 'Password must be at least 6 characters';
  }
  if (trimmed.toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
    return 'Wrong email or password';
  }
  return null;
}
