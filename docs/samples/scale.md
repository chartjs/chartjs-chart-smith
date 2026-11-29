# Scale Options

```js chart-editor
// <block:scale:0>
const scale = {
  grid: {
    display: true,
    color: 'rgba(54, 162, 235, 0.3)',
    lineWidth: 1
  },
  ticks: {
    display: true,
    color: '#666',
    font: {
      size: 10
    },
    padding: 4,
    rCallback: (tick) => (tick <= 5 ? tick.toFixed(1) : String(tick)),
    xCallback: (tick) => (tick < 0 ? '-j' + -tick : '+j' + tick)
  }
};
// </block:scale>

// <block:config:1>
const config = {
  type: 'smith',
  data: {
    datasets: [{
      label: 'Load',
      borderColor: Utils.color(1),
      backgroundColor: Utils.color(1),
      data: [{real: 0.5, imag: 0.5}, {real: 1, imag: 0}, {real: 2, imag: -1}]
    }]
  },
  options: {
    scales: {
      r: scale
    }
  }
};
// </block:config>

const actions = [
  {
    name: 'Toggle grid',
    handler(chart) {
      scale.grid.display = !scale.grid.display;
      chart.update();
    }
  },
  {
    name: 'Toggle labels',
    handler(chart) {
      scale.ticks.display = !scale.ticks.display;
      chart.update();
    }
  }
];

module.exports = {
  actions,
  config
};
```
