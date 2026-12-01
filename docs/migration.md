# Migration from 0.x

chartjs-chart-smith 1.x works with Chart.js 3.x and 4.x, and 0.x with Chart.js 2.7 to 2.9. Most of the changes follow those Chart.js 3 made: its [migration guide](https://www.chartjs.org/docs/latest/migration/v3-migration.html) covers the options shared with other charts, such as the tooltip and the datasets.

## Requirements

Update Chart.js along with chartjs-chart-smith:

```bash
npm install chart.js@4 chartjs-chart-smith@1
```

## Registration

0.x registered the smith chart on Chart.js when it was imported. 1.x exports the controller and the scale, which are registered like the other components of Chart.js:

```js
// 0.x
import Chart from 'chart.js';
import 'chartjs-chart-smith';
```

```js
// 1.x
import {Chart, LineElement, PointElement, Tooltip, Legend} from 'chart.js';
import {SmithController, SmithScale} from 'chartjs-chart-smith';

Chart.register(SmithController, SmithScale, LineElement, PointElement, Tooltip, Legend);
```

With `chart.js/auto`, which registers all the components of Chart.js, only `SmithController` and `SmithScale` need to be registered.

## Script tags

The build for script tags still registers itself on the global `Chart`, and now also exposes the components as `window.ChartSmith`. The files of the package changed:

| 0.x                                   | 1.x                                       |
| ------------------------------------- | ----------------------------------------- |
| `dist/chartjs-chart-smith.js`         | `dist/chartjs-chart-smith.umd.js`         |
| `dist/chartjs-chart-smith.min.js`     | `dist/chartjs-chart-smith.umd.min.js`     |

`dist/chartjs-chart-smith.js` is now the ES module build, which does not work in a script tag. A link to the package without a path, as below, gets the right file:

```html
<script src="https://cdn.jsdelivr.net/npm/chart.js@4"></script>
<script src="https://cdn.jsdelivr.net/npm/chartjs-chart-smith@1"></script>
```

## Modules

The package is an ES module, with a CommonJS build for `require()` and TypeScript declarations for both. With TypeScript, `type: 'smith'` charts are typed: their data, dataset options and scale options are checked.

## Scale options

The scale is configured under `scales.r` rather than `scale`, `gridLines` is now `grid`, and the `fontColor`, `fontFamily`, `fontSize` and `fontStyle` tick options are now `color` and `font`:

```js
// 0.x
const options = {
	scale: {
		gridLines: {
			color: 'rgba(0, 0, 0, 0.1)'
		},
		ticks: {
			fontColor: 'black',
			fontFamily: 'Helvetica',
			fontSize: 12,
			fontStyle: 'normal'
		}
	}
};
```

```js
// 1.x
const options = {
	scales: {
		r: {
			grid: {
				color: 'rgba(0, 0, 0, 0.1)'
			},
			ticks: {
				color: 'black',
				font: {
					family: 'Helvetica',
					size: 12,
					style: 'normal'
				}
			}
		}
	}
};
```

The other options did not change: `display`, `grid.display`, `grid.lineWidth`, `ticks.display`, `ticks.padding`, `ticks.rCallback` and `ticks.xCallback`. The callbacks are still called with the scale as `this`. The grid and tick options can now be [scriptable](https://www.chartjs.org/docs/latest/general/options.html#scriptable-options), except the callbacks.

## Reactance notation

The reactances are shown in the notation of electrical engineering, where Smith charts are used:

|                     | 0.x                 | 1.x                 |
| ------------------- | ------------------- | ------------------- |
| Reactance arcs      | `0.5i`, `-0.5i`     | `j0.5`, `-j0.5`     |
| Tooltip values      | `1 + 2i`, `1 + -1i` | `1 + j2`, `1 - j1`  |

To show them as before, set the label callback of the arcs, and the one of the tooltip, which Chart.js 3 moved from `tooltips` to `plugins.tooltip`:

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

## Data

The values can now also be given as `[real, imag]` arrays, besides `{real, imag}` objects. As in other Chart.js charts, the values of a dataset use one form: Chart.js reads a dataset by the form of its first value.

```js
const data = {
	datasets: [{
		label: 'Objects',
		data: [{real: 1, imag: 2}, {real: 1, imag: -1}]
	}, {
		label: 'Arrays',
		data: [[0.5, -1], null, [2, 0]]
	}]
};
```

A `null` value now leaves a gap in the line, as in line charts, rather than throwing an error.

## Point positions

Points are now placed at the reflection coefficient of their impedance, Γ = (z - 1) / (z + 1), computed directly. 0.x placed them at the intersection of their resistance and reactance circles, which lost its precision near the real axis: a point with a reactance under about 1e-7, as computations meant to give 0 can, could be drawn far from its place. These points now move to their exact position, and the other points stay where they were.

An infinite resistance, the open circuit, is now drawn at the right end of the real axis rather than hidden.

## Defaults

The defaults of the smith chart follow the layout of Chart.js 3. To change them for all the smith charts:

- the chart options, `Chart.defaults.smith` in 0.x, are now in `Chart.overrides.smith`;
- the dataset options are in `Chart.defaults.datasets.smith`;
- the scale options, `Chart.scaleService.getScaleDefaults('smith')` in 0.x, are now in `Chart.defaults.scales.smith`.

## Extensions

For the code extending the controller or the scale:

- The controller is a `DatasetController` of Chart.js 3, rather than an extension of the line controller. Its `calculatePointPosition` method is replaced by the `getPointPosition(real, imag)` method of the scale, which it calls in `updateElements`.
- The `getLabelForIndex` method of the scale is replaced by the `getLabelAndValue` method of the controller.
