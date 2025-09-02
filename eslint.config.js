import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  { ignores: ['dist'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
      // Choose ONE of these options:
      
      // Option 1: Completely disable unused variable warnings
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      
      // OR Option 2: Allow unused variables that start with underscore
      // '@typescript-eslint/no-unused-vars': ['error', { 
      //   'argsIgnorePattern': '^_',
      //   'varsIgnorePattern': '^_'
      // }],
      
      // OR Option 3: Only warn instead of error
      // '@typescript-eslint/no-unused-vars': 'warn',
      // 'no-unused-vars': 'warn',
    },
  },
)
