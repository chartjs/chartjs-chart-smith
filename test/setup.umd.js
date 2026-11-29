// Setup of the UMD smoke suite: the Chart.js and smith chart bundles, loaded
// with script tags in that order.
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Failed to load ' + src));
    document.head.appendChild(script);
  });
}

await loadScript('/node_modules/chart.js/dist/chart.umd.min.js');
await loadScript('/dist/chartjs-chart-smith.umd.min.js');
