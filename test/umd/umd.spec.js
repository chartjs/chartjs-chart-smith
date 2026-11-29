describe('UMD bundle', () => {
  it('should expose its components', () => {
    expect(window.ChartSmith.SmithController.id).toBe('smith');
    expect(window.ChartSmith.SmithScale.id).toBe('smith');
  });

  it('should register itself on the global Chart', () => {
    const {Chart, ChartSmith} = window;

    expect(Chart.registry.getController('smith')).toBe(ChartSmith.SmithController);
    expect(Chart.registry.getScale('smith')).toBe(ChartSmith.SmithScale);
  });

  it('should create a smith chart', () => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 300;
    document.body.appendChild(canvas);

    const chart = new window.Chart(canvas, {
      type: 'smith',
      data: {datasets: [{label: 'Dataset', data: [{real: 1, imag: 1}, [0.5, -1]]}]},
      options: {animation: false, responsive: false}
    });
    const meta = chart.getDatasetMeta(0);

    expect(meta.data.length).toBe(2);
    expect(meta.data[0].x).toBeCloseTo(chart.scales.r.getPointPosition(1, 1).x, 5);

    chart.destroy();
    canvas.remove();
  });
});
