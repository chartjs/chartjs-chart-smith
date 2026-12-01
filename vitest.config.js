// The resolver of ESLint 6 does not read the exports of package.json.
// eslint-disable-next-line import/no-unresolved
import {defineConfig} from 'vitest/config';
import {playwright} from '@vitest/browser-playwright';

// The specs draw on a real canvas, so they run in browsers rather than jsdom.
export default defineConfig({
	test: {
		globals: true,
		restoreMocks: true,
		include: ['test/specs/**/*.spec.js'],
		setupFiles: ['test/setup.js'],
		coverage: {
			provider: 'istanbul',
			include: ['src/**/*.ts'],
			exclude: ['src/types.ts'],
			// lcov for Coveralls, html to browse locally.
			reporter: ['lcov', 'html', 'text-summary'],
			reportsDirectory: 'coverage'
		},
		browser: {
			enabled: true,
			// Explicitly disable hardware acceleration, to make rendering more stable.
			// https://github.com/chartjs/Chart.js/pull/5629
			provider: playwright({
				launchOptions: {
					args: ['--disable-accelerated-2d-canvas'],
					firefoxUserPrefs: {
						'layers.acceleration.disabled': true,
						'gfx.canvas.accelerated': false
					}
				}
			}),
			instances: [
				{browser: 'chromium'},
				{browser: 'firefox'}
			],
			// A desktop sized page: the default is a phone sized frame.
			viewport: {width: 1024, height: 768}
		}
	}
});
