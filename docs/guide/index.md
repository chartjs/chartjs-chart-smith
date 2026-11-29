# Getting Started

A Smith chart type for Chart.js >= 3.0.0: plot complex values, such as normalized impedances or reflection coefficients, on the constant resistance circles and constant reactance arcs of a Smith chart.

## Installation

```bash
npm install chart.js chartjs-chart-smith
```

:::tip

For Chart.js 2.7 to 2.9, use [version 0.x of this chart](https://github.com/chartjs/chartjs-chart-smith/tree/v0.3.0).
See [Migration from 0.x](./migration) to upgrade.

:::

## Integration

### Bundlers (ES modules)

Register the smith chart controller and scale, along with the line and point elements it draws with:

```js
import {Chart, LineElement, PointElement, Tooltip, Legend} from 'chart.js';
import {SmithController, SmithScale} from 'chartjs-chart-smith';

Chart.register(SmithController, SmithScale, LineElement, PointElement, Tooltip, Legend);
```

If you import `chart.js/auto`, only `SmithController` and `SmithScale` need to be registered.

The package ships its TypeScript declarations: once imported, `'smith'` is a known chart type and the dataset and scale options are typed.

:::warning

The TypeScript declarations are written against the typings of Chart.js 4. With Chart.js 3 the chart works, but TypeScript may report errors in the declarations.

:::

### Script tags

The UMD build registers itself on the global `Chart` when it is loaded after Chart.js:

```html
<script src="https://cdn.jsdelivr.net/npm/chart.js@4"></script>
<script src="https://cdn.jsdelivr.net/npm/chartjs-chart-smith@1"></script>
```

## Usage

Set the chart `type` to `'smith'`. Each value is a complex number, given as an object with `real` and `imag` properties, or as a `[real, imag]` array.

```js
const chart = new Chart(document.getElementById('chart'), {
  type: 'smith',
  data: {
    datasets: [{
      label: 'Dataset 1',
      data: [{real: 0, imag: 1}, {real: 1, imag: 1}, [0.5, -1]]
    }]
  }
});
```

The tooltip shows each value as `real + imag i`.
