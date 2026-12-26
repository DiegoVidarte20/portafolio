import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import react from 'eslint-plugin-react' // <-- 1. Importamos el plugin principal

export default [
  { ignores: ['dist'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    // Le indicamos a ESLint la versión de React para evitar warnings
    settings: { react: { version: '18.2' } }, 
    plugins: {
      'react': react, // <-- 2. Registramos el plugin
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules, // <-- 3. Activamos las reglas base de React
      ...react.configs['jsx-runtime'].rules, // <-- 4. Reglas para React 17+ (no necesitas importar React)
      ...reactHooks.configs.recommended.rules,
      
      // Puedes dejar tu regla, el plugin de React ya evitará que 'motion' marque error
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      // React 19 ya no usa propTypes
      'react/prop-types': 'off',
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  },
]