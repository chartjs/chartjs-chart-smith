// Setup of the specs. Karma loads Chart.js, then this file, then the UMD build
// of the smith chart, which registers itself on the global Chart.
import {Chart} from 'chart.js';

// force ratio=1 for tests on high-res/retina devices
window.devicePixelRatio = 1;

// The colors plugin of Chart.js 4 would override the default colors.
if (Chart.defaults.plugins.colors) {
	Chart.defaults.plugins.colors.enabled = false;
}
