// Demo-only account for the UI tests; not a real credential.
export const DEMO_EMAIL = 'demo@mobileci.test';
export const DEMO_PASSWORD = 'demo1234';

// shortcut: accounts live in app memory (email -> plain password) and vanish on restart; use a real backend with hashed passwords for a real app.
export type Accounts = Readonly<Record<string, string>>;
export const DEMO_ACCOUNTS: Accounts = { [DEMO_EMAIL]: DEMO_PASSWORD };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const normalizeEmail = (email: string) => email.trim().toLowerCase();

// Checks shared by login and signup, in the order the user sees them.
function checkEmailAndPassword(email: string, password: string): string | null {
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
  return null;
}

export function validateLogin(
  email: string,
  password: string,
  accounts: Accounts,
): string | null {
  const error = checkEmailAndPassword(email, password);
  if (error) {
    return error;
  }
  const key = normalizeEmail(email);
  if (!Object.hasOwn(accounts, key) || accounts[key] !== password) {
    return 'Wrong email or password';
  }
  return null;
}

export function validateSignup(
  email: string,
  password: string,
  confirm: string,
  accounts: Accounts,
): string | null {
  const error = checkEmailAndPassword(email, password);
  if (error) {
    return error;
  }
  if (password !== confirm) {
    return 'Passwords do not match';
  }
  if (Object.hasOwn(accounts, normalizeEmail(email))) {
    return 'An account with this email already exists';
  }
  return null;
}

export function addAccount(
  accounts: Accounts,
  email: string,
  password: string,
): Accounts {
  return { ...accounts, [normalizeEmail(email)]: password };
}
