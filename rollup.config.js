import cleanup from 'rollup-plugin-cleanup';
import resolve from '@rollup/plugin-node-resolve';
import swc from '@rollup/plugin-swc';
import terser from '@rollup/plugin-terser';
import {readFileSync} from 'fs';

const {name, version, homepage, license} = JSON.parse(readFileSync('./package.json'));

const banner = `/*!
 * ${name} v${version}
 * ${homepage}
 * (c) ${(new Date(process.env.SOURCE_DATE_EPOCH ? (process.env.SOURCE_DATE_EPOCH * 1000) : new Date().getTime())).getFullYear()} Chart.js Contributors
 * Released under the ${license} license
 */`;

const external = ['chart.js', 'chart.js/helpers'];
const globals = {
  'chart.js': 'Chart',
  'chart.js/helpers': 'Chart.helpers'
};

const plugins = (minify) => [
  resolve({extensions: ['.js', '.ts']}),
  swc({
    swc: {
      jsc: {
        parser: {syntax: 'typescript'},
        target: 'es2022'
      },
      module: {type: 'es6'},
      sourceMaps: true
    }
  }),
  minify
    ? terser({format: {preamble: banner}})
    : cleanup({comments: ['some'], extensions: ['js', 'ts']})
];

const umd = (file, minify) => ({
  input: 'src/index.umd.ts',
  plugins: plugins(minify),
  external,
  output: {
    name: 'ChartSmith',
    file,
    banner: minify ? undefined : banner,
    format: 'umd',
    indent: false,
    globals,
    sourcemap: true
  }
});

export default [
  // UMD builds, for script tags: register themselves on the global Chart.
  umd(`dist/${name}.umd.js`, false),
  umd(`dist/${name}.umd.min.js`, true),

  // ESM and CommonJS builds: the components are registered by the user.
  {
    input: 'src/index.ts',
    plugins: plugins(false),
    external,
    output: [{
      file: `dist/${name}.js`,
      banner,
      format: 'esm',
      indent: false,
      sourcemap: true
    }, {
      file: `dist/${name}.cjs`,
      banner,
      format: 'cjs',
      indent: false,
      sourcemap: true
    }]
  }
];
