/* eslint-disable import/no-nodejs-modules */

import {readFileSync} from 'fs';
import {dts} from 'rollup-plugin-dts';
import terser from '@rollup/plugin-terser';
import typescript from '@rollup/plugin-typescript';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

const banner = `/*!
 * ${pkg.name} v${pkg.version}
 * ${pkg.homepage}
 * (c) ${new Date().getFullYear()} Chart.js Contributors
 * Released under the ${pkg.license} license
 */`;

const external = [
	'chart.js',
	'chart.js/helpers'
];

const globals = {
	'chart.js': 'Chart',
	'chart.js/helpers': 'Chart.helpers'
};

export default [
	// UMD builds, for script tags: register themselves on the global Chart.
	{
		input: 'src/index.umd.ts',
		output: {
			name: 'ChartSmith',
			file: `dist/${pkg.name}.umd.js`,
			banner,
			format: 'umd',
			indent: false,
			globals
		},
		plugins: [
			typescript()
		],
		external
	},
	{
		input: 'src/index.umd.ts',
		output: {
			name: 'ChartSmith',
			file: `dist/${pkg.name}.umd.min.js`,
			format: 'umd',
			indent: false,
			globals
		},
		plugins: [
			typescript(),
			terser({
				output: {
					preamble: banner
				}
			})
		],
		external
	},

	// ESM and CommonJS builds, for bundlers: the components are registered by the user.
	{
		input: 'src/index.ts',
		output: [{
			file: `dist/${pkg.name}.js`,
			banner,
			format: 'esm',
			indent: false
		}, {
			file: `dist/${pkg.name}.cjs`,
			banner,
			format: 'cjs',
			indent: false
		}],
		plugins: [
			typescript()
		],
		external
	},

	// TypeScript declarations, for the ESM (.d.ts) and CommonJS (.d.cts) builds.
	{
		input: 'src/index.ts',
		output: [{
			file: 'dist/index.d.ts',
			format: 'esm'
		}, {
			file: 'dist/index.d.cts',
			format: 'esm'
		}],
		plugins: [
			dts()
		],
		external
	}
];
