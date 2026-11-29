# chartjs-chart-smith

[![MIT license](https://img.shields.io/github/license/chartjs/chartjs-chart-smith)](https://github.com/chartjs/chartjs-chart-smith/blob/master/LICENSE.md)
[![CI](https://github.com/chartjs/chartjs-chart-smith/actions/workflows/ci.yml/badge.svg)](https://github.com/chartjs/chartjs-chart-smith/actions/workflows/ci.yml)
[![Coverage Status](https://coveralls.io/repos/github/chartjs/chartjs-chart-smith/badge.svg?branch=master)](https://coveralls.io/github/chartjs/chartjs-chart-smith?branch=master)

Provides a Smith Chart for use with [Chart.js](http://www.chartjs.org) 3.0.0 and later, with TypeScript declarations for Chart.js 4.

| chartjs-chart-smith | Chart.js  |
| ------------------- | --------- |
| 1.x                 | >= 3.0.0  |
| 0.x                 | 2.7 - 2.9 |

## Installation

```bash
npm install chart.js chartjs-chart-smith
```

## Example

Register the smith chart controller and scale, then create a chart with the `'smith'` type. Each value is a complex number, given as `{real, imag}` or `[real, imag]`.

```js
import {Chart, LineElement, PointElement, Tooltip, Legend} from 'chart.js';
import {SmithController, SmithScale} from 'chartjs-chart-smith';

Chart.register(SmithController, SmithScale, LineElement, PointElement, Tooltip, Legend);

const chart = new Chart(document.getElementById('chart'), {
  type: 'smith',
  data: {
    datasets: [{
      label: 'Impedance',
      data: [
        {real: 1, imag: 2},
        {real: 1, imag: 1},
        [0.5, -1]
      ]
    }]
  },
  options: {
    scales: {
      r: {
        grid: {color: 'rgba(0, 0, 0, 0.1)'},
        ticks: {font: {size: 10}}
      }
    }
  }
});
```

With `chart.js/auto`, only `SmithController` and `SmithScale` need to be registered.

The TypeScript declarations are written against the typings of Chart.js 4: with Chart.js 3, the chart works, but TypeScript may report errors in them.

In a page without a bundler, load the UMD build after Chart.js. It registers itself:

```html
<script src="https://cdn.jsdelivr.net/npm/chart.js@4"></script>
<script src="https://cdn.jsdelivr.net/npm/chartjs-chart-smith@1"></script>
```

## Migration from 0.x

Version 1 follows the changes Chart.js 3 made to the options, as the scale options show below. See the [migration guide](https://www.chartjs.org/chartjs-chart-smith/latest/guide/migration) for all the changes.

Before, with 0.x:

```js
const options = {
  scale: {
    gridLines: {
      color: 'rgba(0, 0, 0, 0.1)'
    },
    ticks: {
      fontColor: 'black',
      fontSize: 12
    }
  }
};
```

After, with 1.x:

```js
const options = {
  scales: {
    r: {
      grid: {
        color: 'rgba(0, 0, 0, 0.1)'
      },
      ticks: {
        color: 'black',
        font: {
          size: 12
        }
      }
    }
  }
};
```

## Documentation

Documentation, with live samples, is available at [https://www.chartjs.org/chartjs-chart-smith/latest/](https://www.chartjs.org/chartjs-chart-smith/latest/).

## License

chartjs-chart-smith is available under the [MIT license](LICENSE.md).
