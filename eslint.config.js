import xGovukConfig from '@x-govuk/eslint-config'

export default [
  ...xGovukConfig,
  {
    rules: {
      // Types are checked by TypeScript (`npm run lint:types`), which also
      // knows about the global types declared in `typings/`
      'jsdoc/no-undefined-types': 'off'
    }
  }
]
