import {DatasetController, type ChartMeta, type Element, type LineElement, type PointElement, type UpdateMode} from 'chart.js';
import type SmithScale from './scale';
import type {SmithPoint} from './types';

// The elements are typed as Element, and the data as unknown, for the typings
// of both Chart.js 3 and 4: those of Chart.js 3 do not accept PointElement and
// LineElement as type arguments of DatasetController.

/**
 * Dataset controller for Smith charts.
 *
 * Each data point is a complex number, given as `{real, imag}` or `[real, imag]`.
 * Points are drawn with a PointElement and joined with a LineElement, like a
 * line chart, at the positions computed by the single 'smith' scale.
 */
export default class SmithController extends DatasetController<'smith', Element, Element, SmithPoint> {
	static id = 'smith';

	static defaults = {
		datasetElementType: 'line',
		dataElementType: 'point',
		indexAxis: 'r',
		showLine: true
	};

	static overrides = {
		aspectRatio: 1,
		scales: {
			r: {
				type: 'smith'
			}
		}
	};

	// The resolved dataset options, set by Chart.js (not in its typings).
	declare options: {showLine: boolean};

	override parseObjectData(_meta: ChartMeta, data: unknown[], start: number, count: number): SmithPoint[] {
		const parsed = new Array<SmithPoint>(count);
		for (let i = 0; i < count; ++i) {
			// A null or undefined value is a gap in the line, as in line charts.
			const item = data[start + i] as SmithPoint | null | undefined;
			parsed[i] = item ? {real: item.real, imag: item.imag} : {real: NaN, imag: NaN};
		}
		return parsed;
	}

	override parseArrayData(_meta: ChartMeta, data: unknown[], start: number, count: number): SmithPoint[] {
		const parsed = new Array<SmithPoint>(count);
		for (let i = 0; i < count; ++i) {
			const item = data[start + i] as [number, number] | null | undefined;
			parsed[i] = item ? {real: item[0], imag: item[1]} : {real: NaN, imag: NaN};
		}
		return parsed;
	}

	// A single number is not a complex value: the point is skipped.
	override parsePrimitiveData(_meta: ChartMeta, _data: unknown[], _start: number, count: number): SmithPoint[] {
		const parsed = new Array<SmithPoint>(count);
		for (let i = 0; i < count; ++i) {
			parsed[i] = {real: NaN, imag: NaN};
		}
		return parsed;
	}

	override getLabelAndValue(index: number): {label: string; value: string} {
		const {real, imag} = this.getParsed(index);
		return {
			label: '',
			// R + jX, or R - jX for a negative reactance, as in electrical engineering.
			value: real + (imag < 0 ? ' - j' : ' + j') + Math.abs(imag)
		};
	}

	override update(mode: UpdateMode): void {
		const meta = this._cachedMeta;
		const line = meta.dataset as Element;
		const points = meta.data || [];

		(line as unknown as LineElement).points = points as unknown as PointElement[];

		if (mode !== 'resize') {
			const options = this.resolveDatasetElementOptions(mode);
			if (!this.options.showLine) {
				options.borderWidth = 0;
			}
			this.updateElement(line, undefined, {options}, mode);
		}

		this.updateElements(points, 0, points.length, mode);
	}

	override updateElements(points: Element[], start: number, count: number, mode: UpdateMode): void {
		const scale = this._cachedMeta.rScale as unknown as SmithScale;
		const reset = mode === 'reset';

		for (let i = start; i < start + count; i++) {
			const point = points[i];
			// Without parsing, getParsed returns the raw value, which can be a gap.
			const {real, imag} = this.getParsed(i) || {real: NaN, imag: NaN};
			const position = scale.getPointPosition(real, imag);
			const x = reset ? scale.xCenter : position.x;
			const y = reset ? scale.yCenter : position.y;
			const options = this.resolveDataElementOptions(i, point.active ? 'active' : mode);

			this.updateElement(point, i, {
				x,
				y,
				skip: isNaN(x) || isNaN(y),
				options
			}, mode);
		}
	}
}
