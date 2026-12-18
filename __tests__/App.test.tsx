import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

test('starts on the login screen', async () => {
  let tree!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(<App />);
  });
  expect(
    tree.root.findAllByProps({ testID: 'login-screen' }).length,
  ).toBeGreaterThan(0);
});
