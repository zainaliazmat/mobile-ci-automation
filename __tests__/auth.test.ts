import { DEMO_EMAIL, DEMO_PASSWORD, validateLogin } from '../src/auth';

test.each([
  ['', '', 'Email is required'],
  ['   ', 'demo1234', 'Email is required'],
  ['not-an-email', 'demo1234', 'Enter a valid email'],
  [DEMO_EMAIL, '', 'Password is required'],
  [DEMO_EMAIL, '12345', 'Password must be at least 6 characters'],
  [DEMO_EMAIL, 'wrongpass', 'Wrong email or password'],
  ['other@mobileci.test', DEMO_PASSWORD, 'Wrong email or password'],
])('validateLogin(%j, %j) -> %s', (email, password, expected) => {
  expect(validateLogin(email, password)).toBe(expected);
});

test('accepts the demo account, ignoring email case and spaces', () => {
  expect(validateLogin(DEMO_EMAIL, DEMO_PASSWORD)).toBeNull();
  expect(validateLogin('  DEMO@MobileCI.test ', DEMO_PASSWORD)).toBeNull();
});
