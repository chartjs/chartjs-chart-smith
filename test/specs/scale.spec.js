import {Chart} from 'chart.js';
import {acquireChart} from '../utils';

// The components of the UMD build that karma loaded.
const {SmithScale} = window.ChartSmith;

function smithChart(options = {}, canvas = {width: 400, height: 400}) {
	return acquireChart({
		type: 'smith',
		data: {
			datasets: [{
				label: 'Dataset',
				data: [{real: 1, imag: 1}]
			}]
		},
		options
	}, {canvas});
}

describe('Smith Scale', () => {
	it('should be registered', () => {
		expect(Chart.registry.getScale('smith')).toBe(SmithScale);
		expect(Chart.defaults.scales.smith.position).toBe('chartArea');
	});

	it('should be the default scale of smith charts', () => {
		const chart = smithChart();
		const scale = chart.scales.r;

		expect(scale).toBeInstanceOf(SmithScale);
		expect(scale.axis).toBe('r');
		expect(chart.getDatasetMeta(0).rScale).toBe(scale);
	});

	it('should get the correct value for points', () => {
		const scale = smithChart().scales.r;

		// A 200px wide chart centered on (200, 200)
		scale.xCenter = 200;
		scale.yCenter = 200;
		scale.minDimension = 200;

		expect(scale.getPointPosition(1, 0)).toEqual({x: 200, y: 200});
		expect(scale.getPointPosition(0, 0)).toEqual({x: 100, y: 200});
		expect(scale.getPointPosition(0, -1)).toEqual({x: 200, y: 300});
		expect(scale.getPointPosition(1, -1)).toEqual({x: 220, y: 240});
		expect(scale.getPointPosition(0, 1).x).toBe(200);
		expect(scale.getPointPosition(0, 1).y).toBeCloseTo(100, 10);
		expect(scale.getPointPosition(1, 1)).toEqual({x: 220, y: 160});
		expect(scale.getPointPosition(1000, 0).x).toBeCloseTo(299.8002, 4);
		expect(scale.getPointPosition(1000, 0).y).toBe(200);
	});

	it('should place points at the reflection coefficient of their impedance', () => {
		const scale = smithChart().scales.r;
		scale.xCenter = 200;
		scale.yCenter = 200;
		scale.minDimension = 200;

		// Γ = (z - 1) / (z + 1), with the positive reactances above the real axis.
		[0, 0.2, 1, 3, 50].forEach((real) => {
			[-20, -1, -0.3, 1e-12, 1e-9, 1e-7, 0.5, 2, 100].forEach((imag) => {
				const denominator = Math.pow(real + 1, 2) + Math.pow(imag, 2);
				const position = scale.getPointPosition(real, imag);
				expect(position.x).toBeCloseTo(200 + (100 * (Math.pow(real, 2) + Math.pow(imag, 2) - 1) / denominator), 6);
				expect(position.y).toBeCloseTo(200 - (100 * 2 * imag / denominator), 6);
			});
		});
	});

	it('should place infinite impedances at the open circuit', () => {
		const scale = smithChart().scales.r;
		scale.xCenter = 200;
		scale.yCenter = 200;
		scale.minDimension = 200;

		expect(scale.getPointPosition(Infinity, 0)).toEqual({x: 300, y: 200});
		expect(scale.getPointPosition(Infinity, -3)).toEqual({x: 300, y: 200});
		expect(scale.getPointPosition(2, Infinity)).toEqual({x: 300, y: 200});
		expect(scale.getPointPosition(NaN, 1).x).toBeNaN();
		expect(scale.getPointPosition(Infinity, NaN).x).toBeNaN();
	});

	it('should center the chart in the chart area', () => {
		const chart = smithChart();
		const scale = chart.scales.r;
		const area = chart.chartArea;

		expect(scale.xCenter).toBeCloseTo((area.left + area.right) / 2, 5);
		expect(scale.yCenter).toBeCloseTo((area.top + area.bottom) / 2, 5);
		expect(scale.minDimension).toBeGreaterThan(0);
		expect(scale.minDimension).toBeLessThanOrEqual(Math.min(area.right - area.left, area.bottom - area.top));
	});

	it('should reserve room for the labels', () => {
		const withLabels = smithChart().scales.r;
		const withoutLabels = smithChart({scales: {r: {ticks: {display: false}}}}).scales.r;

		expect(withLabels.minDimension).toBeLessThan(withoutLabels.minDimension);
		expect(withoutLabels.paddingLeft + withoutLabels.paddingRight + withoutLabels.paddingTop + withoutLabels.paddingBottom).toBe(0);
	});

	it('should generate the labels with the default callbacks', () => {
		const scale = smithChart().scales.r;

		expect(scale.rLabels.length).toBe(scale.rTicks.length);
		expect(scale.xLabels.length).toBe(scale.xTicks.length);
		expect(scale.rLabels.slice(0, 3)).toEqual(['0', '0.1', '0.2']);
		expect(scale.xLabels.slice(-2)).toEqual(['j20', 'j50']);
		expect(scale.xLabels.slice(0, 2)).toEqual(['-j50', '-j20']);
	});

	it('should call the label callbacks as callbacks, not as scriptable options', () => {
		const rCallback = jasmine.createSpy('rCallback').and.callFake((tick) => 'r' + tick);
		const xCallback = jasmine.createSpy('xCallback').and.callFake((tick, index) => 'x' + index);
		const scale = smithChart({
			scales: {
				r: {
					ticks: {rCallback, xCallback}
				}
			}
		}).scales.r;

		expect(scale.rLabels[1]).toBe('r0.1');
		expect(scale.xLabels[2]).toBe('x2');
		expect(rCallback).toHaveBeenCalledWith(0.1, 1, scale.rTicks);
		expect(rCallback.calls.first().object).toBe(scale);
	});

	it('should use the font, color and grid options', () => {
		const chart = smithChart({
			scales: {
				r: {
					grid: {color: 'rgb(255, 0, 0)', lineWidth: 3},
					ticks: {color: 'rgb(0, 0, 255)', font: {size: 20}}
				}
			}
		});
		const scale = chart.scales.r;

		expect(scale.options.grid.color).toBe('rgb(255, 0, 0)');
		expect(scale.options.grid.lineWidth).toBe(3);
		expect(scale.options.ticks.color).toBe('rgb(0, 0, 255)');
		expect(scale.options.ticks.font.size).toBe(20);

		const ctx = chart.ctx;
		const strokeStyles = [];
		const fillStyles = [];
		const stroke = ctx.stroke;
		const fillText = ctx.fillText;
		ctx.stroke = function(...args) {
			strokeStyles.push([this.strokeStyle, this.lineWidth]);
			return stroke.apply(this, args);
		};
		ctx.fillText = function(...args) {
			fillStyles.push([this.fillStyle, this.font]);
			return fillText.apply(this, args);
		};
		scale.draw(chart.chartArea);
		ctx.stroke = stroke;
		ctx.fillText = fillText;

		// the horizontal line, the r circles and the x arcs
		expect(strokeStyles.length).toBe(1 + scale.rTicks.length + scale.xTicks.length - 1);
		expect(strokeStyles.every(([color, width]) => color === '#ff0000' && width === 3)).toBe(true);
		// the r and x labels, but not the x === 0 one
		expect(fillStyles.length).toBe(scale.rLabels.length + scale.xLabels.length - 1);
		expect(fillStyles.every(([color, font]) => color === '#0000ff' && font.includes('20px'))).toBe(true);
	});

	it('should only draw the outer circle when the grid is hidden', () => {
		const chart = smithChart({scales: {r: {grid: {display: false}, ticks: {display: false}}}});
		const scale = chart.scales.r;
		const arc = spyOn(chart.ctx, 'arc').and.callThrough();
		const fillText = spyOn(chart.ctx, 'fillText').and.callThrough();

		scale.draw(chart.chartArea);

		expect(arc).toHaveBeenCalledTimes(1);
		expect(arc).toHaveBeenCalledWith(scale.xCenter, scale.yCenter, scale.minDimension / 2, 0, 2 * Math.PI, false);
		expect(fillText).not.toHaveBeenCalled();
	});

	it('should draw nothing when hidden', () => {
		const chart = smithChart({scales: {r: {display: false}}});
		const arc = spyOn(chart.ctx, 'arc').and.callThrough();
		const stroke = spyOn(chart.ctx, 'stroke').and.callThrough();

		chart.scales.r.draw(chart.chartArea);

		expect(arc).not.toHaveBeenCalled();
		expect(stroke).not.toHaveBeenCalled();
	});
});
