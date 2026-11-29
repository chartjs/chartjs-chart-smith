// What the Vitest configs of this repository share: the browsers and the page
// size the specs run with.
import {playwright} from '@vitest/browser-playwright';

// Explicitly disable hardware acceleration to make rendering more stable, and
// keep the page from being throttled while it runs in the background.
// https://github.com/chartjs/Chart.js/pull/5629
export const browserProvider = playwright({
  launchOptions: {
    args: [
      '--disable-accelerated-2d-canvas',
      '--disable-background-timer-throttling',
      '--disable-backgrounding-occluded-windows',
      '--disable-renderer-backgrounding'
    ],
    firefoxUserPrefs: {
      'layers.acceleration.disabled': true,
      'gfx.canvas.accelerated': false
    }
  }
});

// A desktop-sized page: Vitest's default is a phone sized frame.
export const viewport = {width: 1024, height: 768};

export const browserInstances = [
  {browser: 'chromium'},
  {browser: 'firefox'}
];
