/* eslint-disable import/no-nodejs-modules */

import fs from 'fs';
import istanbul from 'rollup-plugin-istanbul';
import builds from './rollup.config.js';

// The UMD build of Chart.js: dist/chart.umd.js since 4.0, dist/chart.js before.
const chartjs = ['node_modules/chart.js/dist/chart.umd.js', 'node_modules/chart.js/dist/chart.js'].find((file) => fs.existsSync(file));

// Options: --watch to run the specs on each change, --coverage to report the coverage.
export default function(karma) {
	const watch = !!karma.watch;
	const coverage = !!karma.coverage;
	const regex = watch ? /\.umd\.js$/ : /\.umd\.min\.js$/;
	const build = builds.filter((v) => v.output.file && v.output.file.match(regex))[0];

	if (watch) {
		build.output.sourcemap = 'inline';
	}

	// In watch mode, the rollup preprocessor bundles with rollup.watch(), which
	// writes the bundles unless told not to: next to the specs, by default.
	const rollupWatch = {
		skipWrite: true,
		allowInputInsideOutputPath: true
	};

	karma.set({
		singleRun: !watch,
		autoWatch: watch,
		browsers: ['firefox'],
		frameworks: ['jasmine'],
		reporters: ['spec', 'kjhtml'],
		logLevel: karma.LOG_WARN,

		files: [
			{pattern: './test/fixtures/**/*.js', included: false},
			{pattern: './test/fixtures/**/*.png', included: false},
			chartjs,
			'test/index.js',
			'src/index.umd.ts',
			'test/specs/**/*.js'
		],

		// Served as scripts, after the rollup preprocessor.
		mime: {
			'text/x-typescript': ['ts']
		},

		// Explicitly disable hardware acceleration to make image
		// diff more stable when ran on Travis and dev machine.
		// https://github.com/chartjs/Chart.js/pull/5629
		customLaunchers: {
			firefox: {
				base: 'Firefox',
				prefs: {
					'layers.acceleration.disabled': true
				}
			}
		},

		preprocessors: {
			'test/fixtures/**/*.js': ['fixtures'],
			'test/specs/**/*.js': ['rollup'],
			'test/index.js': ['rollup'],
			'src/index.umd.ts': ['sources']
		},

		rollupPreprocessor: {
			watch: rollupWatch,
			plugins: [],
			external: [
				'chart.js'
			],
			output: {
				format: 'umd',
				globals: {
					'chart.js': 'Chart'
				}
			}
		},

		customPreprocessors: {
			fixtures: {
				base: 'rollup',
				options: {
					output: {
						format: 'iife',
						name: 'fixture'
					}
				}
			},
			sources: {
				base: 'rollup',
				options: Object.assign({}, build, {watch: rollupWatch})
			}
		}
	});

	if (coverage) {
		karma.reporters.push('coverage');
		karma.coverageReporter = {
			dir: 'coverage/',
			reporters: [
				{type: 'html', subdir: 'html'},
				{type: 'lcovonly', subdir: '.'}
			]
		};
		[
			karma.rollupPreprocessor,
			karma.customPreprocessors.sources.options
		].forEach((v) => {
			(v.plugins || (v.plugins = [])).push(
				istanbul({
					include: 'src/**/*.ts'
				}));
		});
	}
}
