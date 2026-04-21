import path from 'node:path'
import { fileURLToPath } from 'node:url'
import jsPlugin from '@eslint/js'
import autofix from 'eslint-plugin-autofix'
// import importNewLinesPlugin from 'eslint-plugin-import-newlines'
import perfectionist from 'eslint-plugin-perfectionist'
import reactPlugin from 'eslint-plugin-react'
import reactHooksPlugin from 'eslint-plugin-react-hooks'
import reactUseEffect from 'eslint-plugin-react-useeffect'
import simpleImportSortPlugin from 'eslint-plugin-simple-import-sort'
import unusedImports from 'eslint-plugin-unused-imports'
import { tanstackConfig } from '@tanstack/eslint-config'
import pluginQuery from '@tanstack/eslint-plugin-query'

import globals from 'globals'
import tseslint from 'typescript-eslint'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const tsconfigPath = path.resolve(__dirname, 'tsconfig.json')

export default tseslint.config({
  languageOptions: {
    globals: globals.browser,
    parserOptions: {
      // ecmaFeatures: { jsx: true },
      project: tsconfigPath,
      tsconfigRootDir: path.dirname(tsconfigPath),
    },
  },
  ignores: [
    'node_modules',
    'dist',
    '.husky',
    '.prettierignore',
    '**/postcss.config.cjs',
    '**/env-config.js',
    '.storybook/**',
  ],
  extends: [
    jsPlugin.configs.recommended,
    ...tseslint.configs.strict,
    reactHooksPlugin.configs['recommended-latest'],
    ...pluginQuery.configs['flat/recommended'],
    ...tanstackConfig,
  ],
  plugins: {
    'simple-import-sort': simpleImportSortPlugin,
    // 'import-newlines': importNewLinesPlugin,
    reactPlugin,
    'unused-imports': unusedImports,
    'react-useeffect': reactUseEffect,
    autofix,
    perfectionist,
  },
  rules: {
    'no-undef': 'off',
    'no-shadow': 'off',
    'no-console': 'warn',
    'sort-imports': 'off',
    'no-unused-vars': 'off', // неиспользуемые переменные

    '@typescript-eslint/no-namespace': 'off', // выключена ошибка namespace
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-non-null-assertion': 'off',
    '@typescript-eslint/no-non-null-asserted-optional-chain': 'off',
    '@typescript-eslint/no-invalid-void-type': 'off',
    '@typescript-eslint/no-empty-object-type': 'off',
    '@typescript-eslint/no-unnecessary-condition': 'off', // выключена ошибка оператора .?
    '@typescript-eslint/no-unused-vars': 'off', // неиспользуемые переменные
    '@typescript-eslint/array-type': 'off', // можно писать массив через []
    '@typescript-eslint/naming-convention': [
      'error',
      {
        selector: 'variable',
        types: ['boolean'],
        format: ['PascalCase'],
        prefix: [
          'is',
          'are',
          'has',
          'can',
          'should',
          'must',
          'did',
          'was',
          'were',
          'will',
          'with',
          'at',
          'no',
          'in',
          'need',
        ],
        filter: {
          regex: '^_',
          match: false,
        },
      },
    ],
    '@typescript-eslint/no-unused-expressions': [
      'error',
      {
        allowShortCircuit: true,
        // allowTernary: true,
      },
    ],

    '@tanstack/query/exhaustive-deps': 'warn', // выключены зависимости в ключах tanstack/query

    'import/order': 'off',

    'react-hooks/exhaustive-deps': 'off', // выключение зависимостей в useEffect

    'unused-imports/no-unused-imports': 'error', // неиспользуемые импорты
    'unused-imports/no-unused-vars': [
      'error',
      {
        vars: 'all',
        varsIgnorePattern: '^_',
        args: 'after-used',
        argsIgnorePattern: '^_',
        ignoreRestSiblings: true, // игнор неиспользуемой переменной при деструктуризации
      },
    ],
    'autofix/no-debugger': 'error',
    'padding-line-between-statements': [
      'error',
      { blankLine: 'always', prev: 'export', next: '*' },
      { blankLine: 'always', prev: '*', next: 'export' },
    ],
    'simple-import-sort/imports': [
      'error',
      {
        groups: [
          [
            '^node',
            '^vite',
            '^@eslint',
            '^eslint',
            '^react',
            '^redux',
            '^@reduxjs',
            '^@radix-ui',
            '^@tanstack',
            '^@amcharts',
            '^@dnd-kit',
            '^async-mutex',
            '^jwt-decode',
            '^camelcase-keys',
            '^snakecase-keys',
            '^decamelize',
            '^kebabcase-keys',
            '^class-variance-authority',
            '^clsx',
            '^cmdk',
            '^tailwind-merge',
            '^lucide',
            '^@hookform',
            '^vaul',
            '^zod',
            '^@uidotdev',
            '^date-fns',
            '^type-fest',

            // удалить либы?
            '^nanoid',
            // ------------
          ],
          ['^@app(?:/.*)?\\u0000?$'],
          ['^@pages(?:/.*)?\\u0000?$'],
          ['^@api(?:/.*)?\\u0000?$'],
          ['^@routes(?:/.*)?\\u0000?$'],
          [
            '^@ui(?:/.*)?\\u0000?$',
            '^@components(?:/.*)?\\u0000?$',
            '^@store(?:/.*)?\\u0000?$',
            '^@context(?:/.*)?\\u0000?$',
            '^@hooks(?:/.*)?\\u0000?$',
            '^@utils(?:/.*)?\\u0000?$',
            '^@regExps(?:/.*)?\\u0000?$',
            '^@types(?:/.*)?\\u0000?$',
            '^@constants(?:/.*)?\\u0000?$',
            '^@assets(?:/.*)?\\u0000?$',
            '^@enums(?:/.*)?\\u0000?$',
            '^@helpers(?:/.*)?\\u0000?$',
          ],

          ['^\\.\\./[^/]+/.+(?:\\u0000)?$', '^\\./[^/.]+(?:\\u0000)?$'],

          ['^\\u0000'],
        ],
      },
    ],
  },
})
