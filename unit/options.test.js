import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { assertNoUnknownKeys } from '../cypress/support/utils/options.js';

describe('assertNoUnknownKeys', () => {
    it('lets an empty remainder through', () => {
        assert.doesNotThrow(() => assertNoUnknownKeys('configureShop', {}));
    });

    it('names the method and every unknown key', () => {
        assert.throws(() => assertNoUnknownKeys('checkCart', { totl: 1, itemz: [] }), {
            message: 'checkCart: unknown option(s): totl, itemz.',
        });
    });
});
