import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { parseAmount } from '../cypress/support/utils/amounts.js';

describe('parseAmount', () => {
    it('reads the number out of a currency label', () => {
        assert.equal(parseAmount('₹. 100000'), 100000);
        assert.equal(parseAmount('  ₹. 0 '), 0);
    });

    it('keeps the minus sign of a negative amount', () => {
        assert.equal(parseAmount('₹. -100000'), -100000);
    });
});
