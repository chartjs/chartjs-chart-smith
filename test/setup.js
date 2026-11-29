// Setup of the specs: Chart.js with its components and the smith chart
// registered.
import {Chart, registerables} from 'chart.js';
import {setup} from 'chartjs-test-utils';
import {SmithController, SmithScale} from '../src/index.ts';

Chart.register(...registerables, SmithController, SmithScale);

// force ratio=1 for tests on high-res/retina devices
window.devicePixelRatio = 1;

setup({Chart});

if (Chart.defaults.plugins.colors) {
  Chart.defaults.plugins.colors.enabled = false;
}
