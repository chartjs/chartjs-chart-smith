# Impedance Sweep

The normalized impedance of series RLC loads in a 50 Ω system, from 1 MHz to 1 GHz. Each load follows its constant resistance circle and crosses the real axis at resonance.

```js chart-editor
// <block:loads:0>
const loads = [
  {label: 'R = 25 Ω', r: 25, l: 100e-9, c: 10e-12},
  {label: 'R = 50 Ω', r: 50, l: 100e-9, c: 10e-12},
  {label: 'R = 100 Ω', r: 100, l: 100e-9, c: 10e-12}
];
// </block:loads>

// <block:data:1>
const data = {
  datasets: loads.map((load, i) => ({
    label: load.label,
    borderColor: Utils.color(i),
    backgroundColor: Utils.color(i),
    borderWidth: 2,
    pointRadius: 0,
    pointHitRadius: 4,
    data: Utils.rlcSweep({r: load.r, l: load.l, c: load.c, from: 1e6, to: 1e9, count: 200})
  }))
};
// </block:data>

// <block:config:2>
const config = {
  type: 'smith',
  data: data,
  options: {
    interaction: {
      mode: 'nearest',
      intersect: false
    }
  }
};
// </block:config>

module.exports = {
  config
};
```
