# Migration from 0.x

Version 0.x supports Chart.js 2. Version 1 supports Chart.js 3.0.0 and later, and follows the changes Chart.js 3 made to the options:

- Chart.js 3.0.0 or later is required.
- With a bundler, register `SmithController` and `SmithScale` (see [Integration](./#integration)).
- The scale options moved from `options.scale` to `options.scales.r`.
- `gridLines` is now `grid`.
- `ticks.fontColor`, `fontFamily`, `fontSize` and `fontStyle` are now `ticks.color` and `ticks.font.{family, size, style}`.
- `options.tooltips` is now `options.plugins.tooltip`, as in Chart.js.
- The bundles were renamed: `dist/chartjs-chart-smith.umd.min.js` for script tags, `dist/chartjs-chart-smith.js` (ESM) and `dist/chartjs-chart-smith.cjs` for bundlers.
- TypeScript declarations are now included. They need Chart.js 4.
