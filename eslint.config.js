import pluginVue from 'eslint-plugin-vue'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'

export default defineConfigWithVueTs(
  { name: 'app/files-to-lint', files: ['**/*.{ts,mts,vue}'] },
  { name: 'app/ignores', ignores: ['dist/**', 'dev-dist/**', 'coverage/**'] },

  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,

  {
    name: 'app/quality-gate',
    rules: {
      // Regel gegen any / fehlende Typen
      '@typescript-eslint/no-explicit-any': 'error',
      // Typischer AI-Smell: ungenutzte Imports/Variablen
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
  {
    name: 'app/magic-numbers',
    files: ['src/**/*.{ts,vue}'],
    rules: {
      // Typischer AI-Smell: unbenannte Zahlen im Code
      '@typescript-eslint/no-magic-numbers': ['error', {
        ignore: [0, 1, -1],
        ignoreArrayIndexes: true,
        ignoreEnums: true,
        ignoreTypeIndexes: true,
      }],
    },
  },
)