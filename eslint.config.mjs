// ESLint 9 and later read only flat config; this replaces .eslintrc.json.
import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier'

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // Turns off style rules that Prettier owns
  prettier,
  {
    rules: {
      eqeqeq: 'error',
      'no-console': 'warn',
      'react/display-name': 'off',
      'react/no-children-prop': 'off',
      'react/react-in-jsx-scope': 'off',
    },
  },
  globalIgnores([
    'node_modules/**',
    '.next/**',
    'out/**',
    'build/**',
    'dist/**',
    'public/**',
    'next-env.d.ts',
  ]),
])
