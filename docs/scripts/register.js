import Chart from 'chart.js/auto';
import {SmithController, SmithScale} from '../../dist/chartjs-chart-smith.js';
import {version} from '../../package.json';

Chart.register(SmithController, SmithScale);

Chart.register({
  id: 'version',
  afterDraw(chart) {
    const ctx = chart.ctx;
    ctx.save();
    ctx.font = '9px monospace';
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText('Chart.js v' + Chart.version + ' + chartjs-chart-smith v' + version, chart.width, 0);
    ctx.restore();
  }
});
