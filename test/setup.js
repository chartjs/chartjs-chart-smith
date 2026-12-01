// Setup of the specs: Chart.js with all its components, and the smith chart
// registered by the entry point of the UMD build, as in a page with script tags.
import {Chart, registerables} from 'chart.js';
import '../src/index.umd.ts';

Chart.register(...registerables);

// force ratio=1 for tests on high-res/retina devices
window.devicePixelRatio = 1;

// The colors plugin of Chart.js 4 would override the default colors.
if (Chart.defaults.plugins.colors) {
	Chart.defaults.plugins.colors.enabled = false;
}
