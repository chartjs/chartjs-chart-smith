# chartjs-chart-smith

[![MIT license](https://img.shields.io/github/license/chartjs/chartjs-chart-smith)](https://github.com/chartjs/chartjs-chart-smith/blob/master/LICENSE.md)
![GitHub Workflow Status](https://img.shields.io/github/workflow/status/chartjs/chartjs-chart-smith/CI)
[![Coverage Status](https://coveralls.io/repos/github/chartjs/chartjs-chart-smith/badge.svg?branch=master)](https://coveralls.io/github/chartjs/chartjs-chart-smith?branch=master)

Provides a Smith Chart for use with [Chart.js](http://www.chartjs.org), with TypeScript declarations.

| chartjs-chart-smith | Chart.js  |
| ------------------- | --------- |
| 1.x                 | 3.x - 4.x |
| 0.x                 | 2.7 - 2.9 |

## Installation

```bash
npm install chart.js chartjs-chart-smith
```

## Example

Register the smith chart controller and scale, then create a chart with the `'smith'` type. Each value is a complex number, given as `{real, imag}` or `[real, imag]`, in one form for all the values of a dataset.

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
				{real: 0.5, imag: -1}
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

In a page without a bundler, load the UMD build after Chart.js. It registers itself:

```html
<script src="https://cdn.jsdelivr.net/npm/chart.js@4"></script>
<script src="https://cdn.jsdelivr.net/npm/chartjs-chart-smith"></script>
```

## Migration from 0.x

The [migration guide](https://www.chartjs.org/chartjs-chart-smith/migration.html) covers the changes in detail: registration, the files for script tags, the options, the data and the point positions. In short:

The options follow the changes Chart.js 3 made: the scale is configured under `scales.r` instead of `scale`, `gridLines` is now `grid`, and the `fontColor`, `fontFamily`, `fontSize` and `fontStyle` ticks options are now `color` and `font`.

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

After:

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

The reactances are now shown in the notation of electrical engineering: the arcs are labeled `j0.5` and `-j0.5` rather than `0.5i` and `-0.5i`, and the tooltip shows `1 + j2` and `1 - j1` rather than `1 + 2i` and `1 + -1i`. To show them as before:

```js
const options = {
	scales: {
		r: {
			ticks: {
				xCallback: (tick) => tick + 'i'
			}
		}
	},
	plugins: {
		tooltip: {
			callbacks: {
				label: (context) => `${context.dataset.label}: ${context.parsed.real} + ${context.parsed.imag}i`
			}
		}
	}
};
```

## Documentation

Documentation is available at [https://www.chartjs.org/chartjs-chart-smith/](https://www.chartjs.org/chartjs-chart-smith/)

## License

chartjs-chart-smith is available under the [MIT license](LICENSE.md).
