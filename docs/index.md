# Smith Charts with Chart.js

## Installation

```bash
npm install chart.js chartjs-chart-smith
```

chartjs-chart-smith works with Chart.js 3.x and 4.x. Register the smith chart controller and scale, then create the chart by setting the `type` attribute to `'smith'`.

```javascript
import {Chart, LineElement, PointElement, Tooltip, Legend} from 'chart.js';
import {SmithController, SmithScale} from 'chartjs-chart-smith';

Chart.register(SmithController, SmithScale, LineElement, PointElement, Tooltip, Legend);

const mySmithChart = new Chart(ctx, {
	type: 'smith',
	data: dataObject
});
```

In a page without a bundler, include `chartjs-chart-smith.umd.min.js` after Chart.js: it registers itself.

### Data Representation

The smith chart can graph multiple datasets at once. The data for each dataset is in the form of complex numbers, given as `{real, imag}` objects or `[real, imag]` arrays. As in other Chart.js charts, the values of a dataset use one form: Chart.js reads a dataset by the form of its first value.

```javascript
const smithChartData = {
	datasets: [{
		label: 'Dataset 1',
		data: [{
			real: 0,
			imag: 1
		}, {
			real: 1,
			imag: 1
		}]
	}, {
		label: 'Dataset 2',
		data: [[0.5, -1], [1, -1]]
	}]
};
```

### Scale Configuration
The smith chart scale can be configured under `scales.r` in the options of the chart.

```javascript
new Chart(ctx, {
	type: 'smith',
	data: dataObject,
	options: {
		scales: {
			r: {
				display: true, // setting false will hide the scale
				grid: {
					// setting false will only draw the outer circle
					display: true,

					// the color of the grid lines
					color: 'rgba(0, 0, 0, 0.1)',

					// thickness of grid lines
					lineWidth: 1
				},
				ticks: {
					// setting false will hide the labels
					display: true,

					// The color of the scale label text
					color: 'black',

					// The font of the labels: family, size, style, weight and lineHeight
					font: {
						family: 'Helvetica',
						size: 12,
						style: 'normal'
					},

					// Distance in pixels between the reactance labels and the outer circle
					padding: 5,

					// Function used to convert the resistance (real) ticks to strings. Default: 0.5
					rCallback: function(tick, index, ticks) {},

					// Function used to convert the reactance (imaginary) ticks to strings. Default: j0.5, -j0.5
					xCallback: function(tick, index, ticks) {}
				}
			}
		}
	}
});
```

### Dataset Configuration

The datasets for smith charts support many of the same options as the line chart, and `showLine: false` to only draw the points.

```javascript
{
	// Bezier Curve tension. Set to 0 for straight lines
	tension: 0,

	// Fill color for dataset
	backgroundColor: 'rgba(0, 0, 0, 0.1)',

	// Width of line
	borderWidth: 1,

	// Line color
	borderColor: 'rgba(0, 0, 0, 0.1)',

	// Line ending style
	borderCapStyle: 'butt',

	// Line dash style
	borderDash: [],

	// Dash offset. Used in conjunction with borderDash property
	borderDashOffset: 0,

	// Line join style
	borderJoinStyle: 'miter',

	// Do we fill the line?
	fill: true,

	// Point radius
	pointRadius: 3,

	// Point style (circle, cross, etc)
	pointStyle: 'circle',

	// Point fill color
	pointBackgroundColor: 'rgba(0, 0, 0, 0.1)',

	// Point stroke color
	pointBorderColor: 'rgba(0, 0, 0, 0.1)',

	// Point stroke width
	pointBorderWidth: 1,

	// Used for hit detection
	pointHitRadius: 3
}
```

## License

chartjs-chart-smith is available under the [MIT license](http://opensource.org/licenses/MIT).

## Bugs & issues

When reporting bugs or issues, if you could include a link to a simple [jsbin](http://jsbin.com) or similar demonstrating the issue, that would be really helpful.