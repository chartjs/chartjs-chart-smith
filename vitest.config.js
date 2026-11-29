import {defineConfig} from 'vitest/config';
import {browserInstances, browserProvider, viewport} from './test/vitest.shared.js';

export default defineConfig({
  test: {
    coverage: {
      provider: 'istanbul',
      include: ['src/**'],
      exclude: ['src/index.umd.ts', 'src/types.ts'],
      reporter: ['lcov', 'html', 'text-summary'],
      reportsDirectory: 'coverage'
    },
    globals: true,
    restoreMocks: true,
    // Random order, so that specs cannot depend on each other; the seed is
    // printed and can be replayed with --sequence.seed=<seed>.
    sequence: {shuffle: true},
    include: ['test/specs/**/*.spec.js'],
    setupFiles: ['test/setup.js'],
    browser: {
      enabled: true,
      instances: browserInstances,
      provider: browserProvider,
      viewport
    }
  }
});
