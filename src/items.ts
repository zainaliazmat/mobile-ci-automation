export type Item = { id: string; title: string; description: string };

export const ITEMS: Item[] = [
  {
    id: '1',
    title: 'Android emulator',
    description: 'Booted on an Ubuntu runner with KVM acceleration.',
  },
  {
    id: '2',
    title: 'iOS simulator',
    description: 'Booted on a macOS runner with xcrun simctl.',
  },
  {
    id: '3',
    title: 'Maestro flows',
    description: 'One YAML test suite that runs on both platforms.',
  },
  {
    id: '4',
    title: 'Jest unit tests',
    description: 'Fast checks that run before any device boots.',
  },
  {
    id: '5',
    title: 'Test artifacts',
    description: 'JUnit report, screenshots and a screen recording per run.',
  },
  {
    id: '6',
    title: 'Pull request gate',
    description: 'A failing test blocks the merge.',
  },
];
