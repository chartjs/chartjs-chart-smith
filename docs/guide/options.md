# Options

## Scale

The smith chart has a single scale, `r`, configured in `options.scales.r`. See [`SmithScaleOptions`](../api/interfaces/SmithScaleOptions) for the types.

```js
const options = {
  scales: {
    r: {
      // setting false will hide the scale
      display: true,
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

        // The font of the labels: family, size, style, weight, lineHeight
        font: {
          family: 'Helvetica',
          size: 12,
          style: 'normal'
        },

        // Distance in pixels between the reactance labels and the outer circle
        padding: 5,

        // Function used to convert real valued ticks to strings
        rCallback: (tick, index, ticks) => tick.toString(),

        // Function used to convert imaginary valued ticks to strings
        xCallback: (tick, index, ticks) => tick.toString() + 'i'
      }
    }
  }
};
```

`grid.color`, `grid.lineWidth`, `ticks.color` and `ticks.font` are [scriptable](https://www.chartjs.org/docs/latest/general/options.html#scriptable-options) with the scale context (with Chart.js 3.0, the `ticks` options get the chart context instead). `rCallback` and `xCallback` are called with the scale as `this`.

## Dataset

The datasets support the same point and line options as the [line chart](https://www.chartjs.org/docs/latest/charts/line.html#dataset-properties), for example:

```js
const dataset = {
  // Bezier Curve tension. Set to 0 for straight lines
  tension: 0,

  // Set to false to only draw the points
  showLine: true,

  // Width of line
  borderWidth: 1,

  // Line color
  borderColor: 'rgba(0, 0, 0, 0.1)',

  // Line dash style
  borderDash: [],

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
};
```

See [`SmithControllerDatasetOptions`](../api/interfaces/SmithControllerDatasetOptions) for the types.
