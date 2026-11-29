# chartjs-chart-smith

[![MIT license](https://img.shields.io/github/license/chartjs/chartjs-chart-smith)](https://github.com/chartjs/chartjs-chart-smith/blob/master/LICENSE.md)
[![CI](https://github.com/chartjs/chartjs-chart-smith/actions/workflows/ci.yml/badge.svg)](https://github.com/chartjs/chartjs-chart-smith/actions/workflows/ci.yml)
[![Coverage Status](https://coveralls.io/repos/github/chartjs/chartjs-chart-smith/badge.svg?branch=master)](https://coveralls.io/github/chartjs/chartjs-chart-smith?branch=master)

Provides a Smith Chart for use with [Chart.js](http://www.chartjs.org) 3.2.0 and later, with TypeScript declarations. Use version 0.x with Chart.js 2.

```js
import {Chart, LineElement, PointElement} from 'chart.js';
import {SmithController, SmithScale} from 'chartjs-chart-smith';

Chart.register(SmithController, SmithScale, LineElement, PointElement);
```

## Documentation

Documentation is available at [https://www.chartjs.org/chartjs-chart-smith/](https://www.chartjs.org/chartjs-chart-smith/)
