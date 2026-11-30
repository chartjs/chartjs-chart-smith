import type {
	AnimationOptions,
	Color,
	ControllerDatasetOptions,
	CoreScaleOptions,
	FontSpec,
	LineControllerChartOptions,
	LineHoverOptions,
	LineOptions,
	PointHoverOptions,
	PointOptions,
	PointPrefixedHoverOptions,
	PointPrefixedOptions,
	Scriptable,
	ScriptableAndArrayOptions,
	ScriptableContext,
	ScriptableScaleContext
} from 'chart.js';
import type SmithScale from './scale';

/**
 * A complex value `real + imag * i`.
 *
 * A type rather than an interface, to be assignable to the AnyObject of the
 * parsed data in the typings of Chart.js 3.
 */
export type SmithPoint = {
	real: number;
	imag: number;
};

/** A position on the canvas, in pixels. */
export interface SmithPixelPosition {
	x: number;
	y: number;
}

/** A grid circle or arc of the smith scale, as passed to `CanvasRenderingContext2D.arc`. */
export interface SmithScaleArc {
	/** Center, in pixels. */
	x: number;
	y: number;
	/** Radius, in pixels. */
	r: number;
	/** Start and end angles, in radians. */
	s: number;
	e: number;
	/** Counterclockwise. */
	cc: boolean;
}

/** A value of a smith chart dataset: `{real, imag}` or `[real, imag]`. */
export type SmithDataPoint = SmithPoint | [real: number, imag: number];

/** Converts a tick of the smith scale to its label. */
export type SmithTickCallback = (this: SmithScale, tick: number, index: number, ticks: number[]) => string;

/**
 * The chart options of a smith chart: those of a line chart.
 *
 * Also an alias for the module augmentation below, where the names of Chart.js
 * itself would take precedence over the imported ones.
 */
export type SmithControllerChartOptions = LineControllerChartOptions;

export interface SmithControllerDatasetOptions
	extends ControllerDatasetOptions,
		ScriptableAndArrayOptions<PointOptions & PointHoverOptions & PointPrefixedOptions & PointPrefixedHoverOptions, ScriptableContext<'smith'>>,
		ScriptableAndArrayOptions<LineOptions & LineHoverOptions, ScriptableContext<'smith'>>,
		AnimationOptions<'smith'> {
	/** The ID of the smith scale to plot this dataset on. */
	rAxisID: string;
	/** If false, the line is not drawn for this dataset. */
	showLine: boolean;
}

export interface SmithScaleGridOptions {
	/** If false, only the outer circle is drawn. */
	display: boolean;
	color: Scriptable<Color, ScriptableScaleContext>;
	lineWidth: Scriptable<number, ScriptableScaleContext>;
}

export interface SmithScaleTickOptions {
	/** If false, the labels are hidden. */
	display: boolean;
	color: Scriptable<Color, ScriptableScaleContext>;
	/** The font, or a function returning it, or an object of fonts properties that can be functions. */
	font: Scriptable<Partial<FontSpec>, ScriptableScaleContext> | {[K in keyof FontSpec]?: Scriptable<FontSpec[K], ScriptableScaleContext>};
	/** Distance in pixels between the reactance labels and the outer circle. */
	padding: number;
	/** Converts the resistance (real) ticks to labels. */
	rCallback: SmithTickCallback;
	/** Converts the reactance (imaginary) ticks to labels. */
	xCallback: SmithTickCallback;
}

export interface SmithScaleOptions extends CoreScaleOptions {
	position: 'chartArea';
	grid: SmithScaleGridOptions;
	ticks: SmithScaleTickOptions;
}

declare module 'chart.js' {
	interface ChartTypeRegistry {
		smith: {
			chartOptions: SmithControllerChartOptions;
			datasetOptions: SmithControllerDatasetOptions;
			defaultDataPoint: SmithDataPoint;
			metaExtensions: object;
			parsedDataType: SmithPoint;
			scales: 'smith';
		};
	}

	interface RadialScaleTypeRegistry {
		smith: {
			options: SmithScaleOptions;
		};
	}
}
