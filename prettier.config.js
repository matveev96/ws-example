//  @ts-check

/** @type {import('prettier').Config & import('prettier-plugin-tailwindcss').PluginOptions} */
const config = {
  tailwindStylesheet: '@app/styles/styles.css',
  tailwindFunctions: ['cn', 'clsx', 'cva'],
  semi: false,
  singleQuote: true,
  trailingComma: 'all',
  printWidth: 120,
  bracketSpacing: true,
}

export default config
