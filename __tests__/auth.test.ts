import {
  DEMO_ACCOUNTS,
  DEMO_EMAIL,
  DEMO_PASSWORD,
  addAccount,
  validateLogin,
  validateSignup,
} from '../src/auth';

test.each([
  ['', '', 'Email is required'],
  ['   ', 'demo1234', 'Email is required'],
  ['not-an-email', 'demo1234', 'Enter a valid email'],
  [DEMO_EMAIL, '', 'Password is required'],
  [DEMO_EMAIL, '12345', 'Password must be at least 6 characters'],
  [DEMO_EMAIL, 'wrongpass', 'Wrong email or password'],
  ['other@mobileci.test', DEMO_PASSWORD, 'Wrong email or password'],
])('validateLogin(%j, %j) -> %s', (email, password, expected) => {
  expect(validateLogin(email, password, DEMO_ACCOUNTS)).toBe(expected);
});

test('accepts the demo account, ignoring email case and spaces', () => {
  expect(validateLogin(DEMO_EMAIL, DEMO_PASSWORD, DEMO_ACCOUNTS)).toBeNull();
  expect(
    validateLogin('  DEMO@MobileCI.test ', DEMO_PASSWORD, DEMO_ACCOUNTS),
  ).toBeNull();
});

test.each([
  ['', '', '', 'Email is required'],
  ['not-an-email', 'secret1', 'secret1', 'Enter a valid email'],
  ['new@mobileci.test', '', '', 'Password is required'],
  [
    'new@mobileci.test',
    '12345',
    '12345',
    'Password must be at least 6 characters',
  ],
  ['new@mobileci.test', 'secret1', 'secret2', 'Passwords do not match'],
  [
    ' DEMO@mobileci.test',
    'secret1',
    'secret1',
    'An account with this email already exists',
  ],
])('validateSignup(%j, %j, %j) -> %s', (email, password, confirm, expected) => {
  expect(validateSignup(email, password, confirm, DEMO_ACCOUNTS)).toBe(
    expected,
  );
});

test('a new account can sign up and then log in; the demo account still works', () => {
  expect(
    validateSignup('New@mobileci.test ', 'secret1', 'secret1', DEMO_ACCOUNTS),
  ).toBeNull();
  const accounts = addAccount(DEMO_ACCOUNTS, 'New@mobileci.test ', 'secret1');

  expect(validateLogin('new@mobileci.test', 'secret1', accounts)).toBeNull();
  expect(validateLogin('new@mobileci.test', 'wrong12', accounts)).toBe(
    'Wrong email or password',
  );
  expect(validateLogin(DEMO_EMAIL, DEMO_PASSWORD, accounts)).toBeNull();
  // The original list is not changed.
  expect(validateLogin('new@mobileci.test', 'secret1', DEMO_ACCOUNTS)).toBe(
    'Wrong email or password',
  );
});
