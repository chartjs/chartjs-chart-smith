import {Chart} from 'chart.js';
import {SmithController, SmithScale} from './index';

// The script tag build registers itself on the global Chart.
Chart.register(SmithController, SmithScale);

export {SmithController, SmithScale};
