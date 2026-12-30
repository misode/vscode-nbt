import tsPlugin from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'
import globals from 'globals'

export default [
	{
		ignores: ['**/out/**', '**/res/**', '**/node_modules/**', 'eslint.config.*'],
	},
	{
		files: ['**/*.ts'],
		languageOptions: {
			parser: tsParser,
			parserOptions: {
				tsconfigRootDir: import.meta.dirname,
				project: './tsconfig.eslint.json',
			},
			globals: {
				...globals.es2015,
				...globals.node,
			},
		},
		plugins: {
			'@typescript-eslint': tsPlugin,
		},
		rules: {
			'@typescript-eslint/consistent-type-imports': [
				'warn',
				{
					prefer: 'type-imports',
				},
			],
			'@typescript-eslint/prefer-readonly': 'warn',
			'comma-dangle': ['warn', 'always-multiline'],
			'eol-last': 'warn',
			indent: ['warn', 'tab', { SwitchCase: 1 }],
			'no-fallthrough': 'warn',
			'prefer-const': 'warn',
			'prefer-object-spread': 'warn',
			'quote-props': ['warn', 'as-needed'],
			quotes: [
				'warn',
				'single',
				{
					avoidEscape: true,
				},
			],
			semi: ['warn', 'never'],
		},
	},
]
