import neostandard from 'neostandard'
import cypress from 'eslint-plugin-cypress'

export default [
  ...neostandard({ ts: true }),
  {
    languageOptions: {
      globals: {
        // also define in src/@types/global.d.ts
        GROOVY_CONSOLE_SERVICE_URL: 'readonly',
        GITHUB_ACCESS_SERVICE_URL: 'readonly',
        LOCAL_DEVELOPMENT: 'readonly'
      }
    }
  },
  {
    files: ['cypress/**/*.ts'],
    ...cypress.configs.recommended
  }
]
