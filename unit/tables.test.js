import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { toCartItems, toOptions } from '../cypress/support/utils/tables.js';

describe('toOptions', () => {
    it('turns yes and no into booleans', () => {
        assert.deepEqual(toOptions({ purchase: 'yes', acceptTerms: 'no' }), { purchase: true, acceptTerms: false });
    });

    it('refuses any other word for a yes or no key', () => {
        assert.throws(() => toOptions({ submit: 'true' }), { message: 'submit must be "yes" or "no", got "true".' });
    });

    it('splits a list, and takes an empty cell as an empty list', () => {
        assert.deepEqual(toOptions({ suggestions: 'India, Indonesia' }), { suggestions: ['India', 'Indonesia'] });
        assert.deepEqual(toOptions({ validationErrors: '' }), { validationErrors: [] });
    });

    it('reads "none" as false only where nothing can be chosen or shown', () => {
        assert.deepEqual(toOptions({ status: 'none', confirmation: 'none', name: 'none' }), {
            status: false,
            confirmation: false,
            name: 'none',
        });
    });

    it('keeps text as it is, an empty cell included', () => {
        assert.deepEqual(toOptions({ email: '', country: 'India' }), { email: '', country: 'India' });
    });
});

describe('toCartItems', () => {
    it('turns the numbers of each row into numbers', () => {
        const rows = [{ product: 'Blackberry', quantity: '2', price: '50000', total: '100000' }];

        assert.deepEqual(toCartItems(rows), [{ product: 'Blackberry', quantity: 2, price: 50000, total: 100000 }]);
    });
});
