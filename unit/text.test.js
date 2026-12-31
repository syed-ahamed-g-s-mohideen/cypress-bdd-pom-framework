import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';

import { exactText } from '../cypress/support/utils/text.js';

describe('exactText', () => {
    // Cypress is only there inside a test run, and the texts here need no escaping.
    before(() => {
        /**
         * Stands in for the escaping Cypress brings.
         * @param {string} text - Text with nothing to escape.
         * @returns {string} The same text.
         */
        const unchanged = (text) => text;
        globalThis.Cypress = { _: { escapeRegExp: unchanged } };
    });

    after(() => {
        delete globalThis.Cypress;
    });

    it('matches the whole text, with or without space around it', () => {
        assert.match('India', exactText('India'));
        assert.match('  India \n', exactText('India'));
    });

    it('does not match a longer text that contains it', () => {
        assert.doesNotMatch('British Indian Ocean Territory', exactText('India'));
        assert.doesNotMatch('Indiana', exactText('India'));
    });
});
