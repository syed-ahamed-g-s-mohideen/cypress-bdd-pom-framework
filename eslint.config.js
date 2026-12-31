import { join } from 'node:path';

import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import cypress from 'eslint-plugin-cypress';
import importPlugin, { createNodeResolver } from 'eslint-plugin-import-x';
import jsdoc from 'eslint-plugin-jsdoc';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import sonarjs from 'eslint-plugin-sonarjs';
import unusedImports from 'eslint-plugin-unused-imports';
import globals from 'globals';

// A step definition needs a comment as much as a page object method does.
const STEP_BLOCKS = 'ExpressionStatement > CallExpression[callee.name=/^(Given|When|Then)$/]';

// Every way of writing a function or a class, so that none goes without a comment.
const REQUIRE_JSDOC = {
    require: {
        ArrowFunctionExpression: true,
        ClassDeclaration: true,
        ClassExpression: true,
        FunctionDeclaration: true,
        FunctionExpression: true,
        MethodDefinition: true,
    },
    checkConstructors: true,
    exemptEmptyConstructors: false,
};

export default [
    { ignores: ['cypress/{downloads,reports,screenshots,videos}/'] },
    js.configs.recommended,
    sonarjs.configs.recommended,
    jsdoc.configs['flat/recommended-error'],
    { languageOptions: { globals: globals.node } },
    { files: ['cypress/**/*.js'], ...cypress.configs.recommended },
    {
        plugins: {
            '@stylistic': stylistic,
            'import-x': importPlugin,
            'simple-import-sort': simpleImportSort,
            'unused-imports': unusedImports,
        },
        settings: {
            // Reads the import aliases from jsconfig.json.
            'import-x/resolver-next': [
                createNodeResolver({ tsconfig: { configFile: join(import.meta.dirname, 'jsconfig.json') } }),
            ],
            jsdoc: { preferredTypes: { Object: 'object' } },
        },
        rules: {
            '@stylistic/arrow-parens': 'error',
            '@stylistic/comma-dangle': ['error', 'always-multiline'],
            '@stylistic/eol-last': 'error',
            '@stylistic/indent': ['error', 4, { SwitchCase: 1 }],
            '@stylistic/no-multiple-empty-lines': ['error', { max: 1, maxBOF: 0, maxEOF: 0 }],
            '@stylistic/no-trailing-spaces': 'error',
            '@stylistic/quotes': ['error', 'single', { avoidEscape: true }],
            '@stylistic/semi': 'error',
            'dot-notation': 'error',
            eqeqeq: 'error',
            'no-var': 'error',
            'prefer-const': 'error',

            'import-x/no-cycle': 'error',
            'import-x/no-duplicates': 'error',
            'import-x/no-unresolved': ['error', { ignore: ['^@badeball/'] }],
            'simple-import-sort/exports': 'error',
            'simple-import-sort/imports': 'error',
            'unused-imports/no-unused-imports': 'error',

            'jsdoc/multiline-blocks': ['error', { noSingleLineBlocks: true, singleLineTags: [] }],
            'jsdoc/no-undefined-types': ['error', { definedTypes: ['Cypress', 'JQuery'] }],
            'jsdoc/require-description': 'error',
            'jsdoc/require-jsdoc': ['error', REQUIRE_JSDOC],
            'jsdoc/tag-lines': ['error', 'never', { startLines: 0 }],
        },
    },
    {
        // A step only names what happens. Browser commands belong to the page objects.
        files: ['cypress/support/step_definitions/**/*.js'],
        rules: {
            'jsdoc/require-jsdoc': ['error', { ...REQUIRE_JSDOC, contexts: [STEP_BLOCKS] }],
            'no-restricted-globals': ['error', { name: 'cy', message: 'Call a page object instead.' }],
        },
    },
];
