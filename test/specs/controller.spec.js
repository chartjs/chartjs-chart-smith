import {Chart} from 'chart.js';
import {acquireChart, triggerMouseEvent} from '../utils';

// The components of the UMD build that karma loaded.
const {SmithController} = window.ChartSmith;

const DATA = [
	{real: 1, imag: 2},
	{real: 1, imag: 1},
	{real: 1, imag: -1}
];

function smithChart(dataset = {}, options = {}) {
	return acquireChart({
		type: 'smith',
		data: {
			datasets: [Object.assign({label: 'My Dataset', data: DATA}, dataset)]
		},
		options
	}, {canvas: {width: 400, height: 400}});
}

describe('Smith Controller', () => {
	it('should be registered', () => {
		expect(Chart.registry.getController('smith')).toBe(SmithController);
		expect(Chart.defaults.datasets.smith.indexAxis).toBe('r');
		expect(Chart.overrides.smith.aspectRatio).toBe(1);
	});

	it('should create a point per value and a line for the dataset', () => {
		const chart = smithChart();
		const meta = chart.getDatasetMeta(0);

		expect(meta.type).toBe('smith');
		expect(meta.controller).toBeInstanceOf(SmithController);
		expect(meta.data.length).toBe(3);
		expect(meta.dataset.points).toBe(meta.data);
	});

	it('should place the points with the scale', () => {
		const chart = smithChart();
		const scale = chart.scales.r;
		const points = chart.getDatasetMeta(0).data;

		DATA.forEach(({real, imag}, i) => {
			const {x, y} = scale.getPointPosition(real, imag);
			expect(points[i].x).toBeCloseTo(x, 5);
			expect(points[i].y).toBeCloseTo(y, 5);
			expect(points[i].skip).toBe(false);
		});
	});

	it('should parse [real, imag] arrays', () => {
		const chart = smithChart({data: [[1, 2], [0.5, -1]]});
		const scale = chart.scales.r;
		const meta = chart.getDatasetMeta(0);

		expect(meta.controller.getParsed(1)).toEqual({real: 0.5, imag: -1});
		expect(meta.data[0].x).toBeCloseTo(scale.getPointPosition(1, 2).x, 5);
	});

	it('should use raw values when parsing is disabled', () => {
		const chart = smithChart({}, {parsing: false});
		const meta = chart.getDatasetMeta(0);

		expect(meta.controller.getParsed(0)).toBe(DATA[0]);
		expect(meta.data[2].y).toBeCloseTo(chart.scales.r.getPointPosition(1, -1).y, 5);
	});

	it('should skip values that are not complex numbers', () => {
		const chart = smithChart({data: [5, {real: 1, imag: 1}]});
		const points = chart.getDatasetMeta(0).data;

		expect(points[0].skip).toBe(true);
	});

	it('should skip null values as gaps', () => {
		[
			{data: [{real: 1, imag: 1}, null, {real: 1, imag: -1}]},
			{data: [[1, 1], null, [1, -1]]}
		].forEach((dataset) => {
			const points = smithChart(dataset).getDatasetMeta(0).data;
			expect(points.map((point) => point.skip)).toEqual([false, true, false]);
		});

		const points = smithChart({data: [{real: 1, imag: 1}, null]}, {parsing: false}).getDatasetMeta(0).data;
		expect(points.map((point) => point.skip)).toEqual([false, true]);
	});

	it('should resolve the point and line options', () => {
		const chart = smithChart({
			borderColor: 'rgb(1, 2, 3)',
			borderWidth: 4,
			pointRadius: 7,
			pointBackgroundColor: (ctx) => (ctx.dataIndex === 1 ? 'red' : 'blue'),
			pointStyle: 'cross'
		});
		const meta = chart.getDatasetMeta(0);

		expect(meta.dataset.options.borderColor).toBe('rgb(1, 2, 3)');
		expect(meta.dataset.options.borderWidth).toBe(4);
		expect(meta.data[0].options.radius).toBe(7);
		expect(meta.data[0].options.pointStyle).toBe('cross');
		expect(meta.data[0].options.backgroundColor).toBe('blue');
		expect(meta.data[1].options.backgroundColor).toBe('red');
	});

	it('should not draw the line when showLine is false', () => {
		const chart = smithChart({showLine: false, borderWidth: 4});

		expect(chart.getDatasetMeta(0).dataset.options.borderWidth).toBe(0);
	});

	it('should move the points when the chart is resized', () => {
		const chart = smithChart();
		const point = chart.getDatasetMeta(0).data[1];
		const before = {x: point.x, y: point.y};

		chart.resize(200, 200);

		expect(point.x).toBeCloseTo(chart.scales.r.getPointPosition(1, 1).x, 5);
		expect(point.x).not.toBeCloseTo(before.x, 1);
	});

	it('should format the value as a complex number', () => {
		const chart = smithChart();
		const controller = chart.getDatasetMeta(0).controller;

		expect(controller.getLabelAndValue(0)).toEqual({label: '', value: '1 + 2i'});
		expect(controller.getLabelAndValue(2)).toEqual({label: '', value: '1 + -1i'});
	});

	it('should show the value in the tooltip', async() => {
		const chart = smithChart({pointHitRadius: 10});
		const point = chart.getDatasetMeta(0).data[1];

		await triggerMouseEvent(chart, 'mousemove', point);

		const tooltip = chart.tooltip;
		expect(tooltip.title).toEqual([]);
		expect(tooltip.body.map((item) => item.lines)).toEqual([['My Dataset: 1 + 1i']]);
	});
});
