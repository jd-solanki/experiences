import { defineConfig } from 'vite-plus'

// The skills CLI owns these; a fix here changes a skill's hash and the next update reverts it.
const SKILLS_CLI = ['.agents/**', '.claude/**', 'skills-lock.json']

export default defineConfig({
  // lint-staged appends the staged files to a string command but not to a function's commands, so
  // `vp check --fix` sees only staged files and typecheck runs on the whole project.
  staged: {
    '*.{js,mjs,cjs,ts,mts,cts,vue,json,jsonc,yaml,yml,toml,md,mdx}': 'vp check --fix',
    '*.{vue,js,jsx,ts,tsx}': () => 'nuxt typecheck',
  },
  fmt: {
    ignorePatterns: ['node_modules/', ...SKILLS_CLI],
    singleQuote: true,
    semi: false,
    trailingComma: 'all',
    overrides: [
      {
        // Without it Oxfmt joins template attributes onto one line; scoped because Oxfmt applies it
        // to JSX too.
        files: ['**/*.vue'],
        options: { singleAttributePerLine: true },
      },
    ],
  },
  lint: {
    ignorePatterns: SKILLS_CLI,
    // Oxlint's default severity is warn, and warnings exit 0.
    categories: { correctness: 'error' },
    // Setting `plugins` replaces Oxlint's defaults, so the first four repeat them.
    plugins: [
      'eslint',
      'typescript',
      'unicorn',
      'oxc',
      'vue',
      'import',
      'jsdoc',
      'node',
      'vitest',
      'promise',
    ],
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    rules: {
      'vite-plus/prefer-vite-plus-imports': 'error',
      'typescript/no-deprecated': 'error',
    },
    // `nuxt typecheck` owns type checking.
    options: { typeAware: true, typeCheck: false },
  },
})
