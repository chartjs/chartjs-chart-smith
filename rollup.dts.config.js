import dts from 'rollup-plugin-dts';

/**
 * Rolls the per-module declarations tsc wrote into build/types into the single
 * dist/index.d.ts the package points at, and the identical dist/index.d.cts
 * that TypeScript needs to see the CommonJS build as CommonJS.
 */
export default {
  input: 'build/types/src/index.d.ts',
  output: [
    {file: 'dist/index.d.ts', format: 'es'},
    {file: 'dist/index.d.cts', format: 'es'}
  ],
  external: ['chart.js', 'chart.js/helpers'],
  plugins: [dts()]
};
