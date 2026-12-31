import sonarjs from 'eslint-plugin-sonarjs';
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import unusedImports from 'eslint-plugin-unused-imports';
import prettier from 'eslint-config-prettier/flat';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    'coverage/**',
    'playwright-report/**',
    'test-results/**',
    '.features-gen/**',
  ]),
  sonarjs.configs.recommended,
  {
    rules: {
      'sonarjs/no-implicit-dependencies': 'off',
      'sonarjs/todo-tag': 'off',
      // Cadeias de ternário em JSX (carregando / sucesso / padrão) são o idioma do React; a regra só gera ruído aqui.
      'sonarjs/no-nested-conditional': 'off',

      // Núcleo de legibilidade e correção (ver AGENTS.md, "Regras de código").
      curly: ['error', 'all'],
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      'no-else-return': ['error', { allowElseIf: false }],
      'no-lonely-if': 'error',
      'no-unneeded-ternary': 'error',
      'no-useless-return': 'error',
      'no-useless-rename': 'error',
      'no-useless-concat': 'error',
      'no-param-reassign': 'error',
      'no-implicit-coercion': ['error', { boolean: false }],
      'object-shorthand': ['error', 'always'],
      'prefer-template': 'error',
      'dot-notation': 'error',
      'array-callback-return': 'error',
      'no-console': ['error', { allow: ['warn', 'error'] }],
      'no-throw-literal': 'error',
      'no-promise-executor-return': 'error',
      'id-length': ['error', { min: 2, properties: 'never', exceptions: ['_'] }],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/no-inferrable-types': 'error',

      // Um import por módulo: dois imports do mesmo arquivo viram um só.
      'import/no-duplicates': ['error', { 'prefer-inline': true }],

      'react/button-has-type': 'error',
      'react/self-closing-comp': 'error',
      'react/jsx-boolean-value': 'error',
      'react/jsx-fragments': ['error', 'syntax'],
      'react/jsx-curly-brace-presence': ['error', { props: 'never', children: 'never' }],
      'react/jsx-no-target-blank': 'error',
      'react/jsx-no-useless-fragment': 'error',
      'react/no-array-index-key': 'error',
      'react/no-unstable-nested-components': 'error',

      'no-restricted-syntax': [
        'error',
        {
          // useXStore() sem seletor re-renderiza o componente a cada mudança da store.
          selector: 'CallExpression[callee.name=/^use[A-Z]\\w*Store$/][arguments.length=0]',
          message: 'Assine só o que o componente usa: useXStore((state) => state.campo).',
        },
        {
          selector: 'Literal[value=/\u2014/]',
          message: 'Nada de travessão (\u2014) no código: use hífen (-).',
        },
      ],
      // Variáveis de ambiente só em src/shared/envs (regra do AGENTS.md).
      'no-restricted-properties': [
        'error',
        { object: 'process', property: 'env', message: 'Leia variáveis de ambiente só por src/shared/envs.' },
      ],
    },
  },
  {
    files: ['src/shared/envs/**', '*.config.*', 'playwright.config.ts', 'tests/**'],
    rules: { 'no-restricted-properties': 'off', 'no-console': 'off', 'no-restricted-syntax': 'off' },
  },
  {
    files: ['**/*.{spec,test}.{ts,tsx}'],
    rules: { '@typescript-eslint/no-non-null-assertion': 'off' },
  },

  {
    plugins: {
      'unused-imports': unusedImports,
    },
    rules: {
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': [
        'error',
        {
          vars: 'all',
          varsIgnorePattern: '^_',
          args: 'after-used',
          argsIgnorePattern: '^_',
        },
      ],
    },
  },
  prettier,
]);

export default eslintConfig;
