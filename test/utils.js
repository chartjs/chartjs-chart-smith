import {Chart} from 'chart.js';

const charts = [];

afterEach(() => {
	charts.splice(0).forEach(({chart, wrapper}) => {
		chart.destroy();
		wrapper.remove();
	});
});

/**
 * Creates a chart in a canvas of the given size, without animations or
 * resizing, and destroys it after the spec.
 */
export function acquireChart(config, {canvas = {width: 512, height: 512}} = {}) {
	const wrapper = document.createElement('div');
	const element = document.createElement('canvas');
	element.width = canvas.width;
	element.height = canvas.height;
	wrapper.appendChild(element);
	document.body.appendChild(wrapper);

	config.options = Object.assign({animation: false, responsive: false}, config.options);
	const chart = new Chart(element.getContext('2d'), config);
	charts.push({chart, wrapper});
	return chart;
}

/**
 * Dispatches a mouse event at the position of the element, and resolves once
 * Chart.js handled it: since 3.0, it handles events on the next animation frame.
 */
export function triggerMouseEvent(chart, type, el) {
	const canvas = chart.canvas;
	const rect = canvas.getBoundingClientRect();
	canvas.dispatchEvent(new MouseEvent(type, {
		clientX: rect.left + el.x,
		clientY: rect.top + el.y,
		cancelable: true,
		bubbles: true,
		view: window
	}));
	return new Promise((resolve) => window.requestAnimationFrame(() => resolve()));
}
