# Basic

```js chart-editor
// <block:data:1>
const data = {
  datasets: [{
    label: 'Measured',
    borderColor: Utils.color(0),
    backgroundColor: Utils.transparentize(Utils.color(0)),
    pointStyle: 'cross',
    pointRadius: 8,
    pointHoverRadius: 10,
    data: [
      {real: 1, imag: 2},
      {real: 1, imag: 1},
      {real: 1, imag: -1},
      [0.5, -0.5]
    ]
  }, {
    label: 'Random',
    borderColor: Utils.color(1),
    backgroundColor: Utils.transparentize(Utils.color(1)),
    showLine: false,
    data: Utils.points({count: 6})
  }]
};
// </block:data>

// <block:config:0>
const config = {
  type: 'smith',
  data: data,
  options: {
    onClick(e, elements, chart) {
      elements.forEach(({datasetIndex, index}) => {
        const meta = chart.getDatasetMeta(datasetIndex);
        console.log(meta.controller.getLabelAndValue(index).value);
      });
    }
  }
};
// </block:config>

const actions = [
  {
    name: 'Randomize',
    handler(chart) {
      chart.data.datasets[1].data = Utils.points({count: 6});
      chart.update();
    }
  },
  {
    name: 'Toggle line',
    handler(chart) {
      const dataset = chart.data.datasets[0];
      dataset.showLine = dataset.showLine === false;
      chart.update();
    }
  }
];

module.exports = {
  actions,
  config,
  output: 'Click a point to log its value'
};
```
