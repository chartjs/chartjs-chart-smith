# Contributing

New contributions to this extension are welcome, just a couple of guidelines:

- Please keep pull requests concise, and document new functionality in the relevant .md file under `docs/`.
- Please ensure that lint and tests pass before opening a pull request.

## Development

The source is TypeScript, in `src/`. The documentation site (VitePress) is an npm workspace in `docs/`, with its own dependencies.

```bash
npm install
npx playwright install chromium firefox  # once, for the tests

npm run build           # build dist/: the bundles and the type declarations
npm run lint            # ESLint, tsc and the type tests
npm run dev             # run the specs in watch mode
npm test                # lint, build and run all tests, as CI does
npm run docs:dev        # run the documentation site locally, rebuilding the plugin on change
npm run typecheck:docs  # type-check the documentation site
```

The specs in `test/specs` run in Chromium and Firefox with Vitest's browser mode; `test/umd` checks the built UMD bundle with a script tag.

Each sample in `docs/samples` is a live editor: a `js chart-editor` code block that assigns `{config, actions, output}` to `module.exports`.
