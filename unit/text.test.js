import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';

import { exactText } from '../cypress/support/utils/text.js';

describe('exactText', () => {
    // Cypress exists only inside a test run.
    before(() => {
        /**
         * Stubs Cypress escaping.
         * @param {string} text - Plain text.
         * @returns {string} Unchanged.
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
