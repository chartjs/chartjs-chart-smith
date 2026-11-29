import {existsSync} from 'node:fs';
import {defineConfig} from 'vitest/config';
import {browserInstances, browserProvider, viewport} from './test/vitest.shared.js';

// Smoke suite for the built bundle: test/umd/*.spec.js run against
// dist/chartjs-chart-smith.umd.min.js, loaded with a script tag after the
// Chart.js UMD bundle, as a page using a CDN would.
const bundle = 'dist/chartjs-chart-smith.umd.min.js';

if (!existsSync(new URL(bundle, import.meta.url))) {
  throw new Error(`${bundle} not found: run \`npm run build\` first, the smoke suite tests the built bundle.`);
}

export default defineConfig({
  // Its own dependency cache, so that it can run beside the main suite.
  cacheDir: 'node_modules/.vite/umd',
  test: {
    browser: {
      enabled: true,
      instances: browserInstances,
      provider: browserProvider,
      viewport
    },
    globals: true,
    include: ['test/umd/**/*.spec.js'],
    restoreMocks: true,
    setupFiles: ['test/setup.umd.js']
  }
});
