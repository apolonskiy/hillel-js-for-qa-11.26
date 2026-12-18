import js from '@eslint/js';
import globals from 'globals';
import { defineConfig } from 'eslint/config';
import stylistic from '@stylistic/eslint-plugin';
import prettier from 'eslint-plugin-prettier/recommended';

export default defineConfig([
    stylistic.configs.recommended,
    {
        files: ['**/*.{js,mjs,cjs}'],
        ignores: [
            'node_modules/**',
            'dist/**',
            '.prettierrc.json',
            'package.json',
            'package-lock.json',
        ],
        plugins: { js, '@stylistic': stylistic },
        extends: ['js/recommended'],
        languageOptions: { globals: globals.node, ecmaVersion: 'latest' },
        rules: {
            '@stylistic/indent': ['error', 2],
            '@stylistic/arrow-spacing': [
                'error',
                { before: true, after: true },
            ],
            '@stylistic/arrow-parens': ['error', 'as-needed'],
            '@stylistic/block-spacing': ['error', 'always'],
        },
    },
    prettier,
]);
