import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { applyGiven, assertNoUnknownKeys, assertOneOf } from '../cypress/support/utils/options.js';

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

describe('assertOneOf', () => {
    it('lets a listed value and a missing one through', () => {
        assert.doesNotThrow(() => assertOneOf('configureCart', 'leave', 'checkout', ['checkout']));
        assert.doesNotThrow(() => assertOneOf('configureCart', 'leave', undefined, ['checkout']));
    });

    it('names the method, option, accepted values and the value refused', () => {
        assert.throws(() => assertOneOf('configureCart', 'leave', '', ['continueShopping', 'checkout']), {
            message: 'configureCart: "leave" must be one of continueShopping, checkout, got "".',
        });
    });
});

describe('applyGiven', () => {
    it('runs the action of every given value in table order, false and empty included', () => {
        const calls = [];

        applyGiven([
            [false, (value) => calls.push(['first', value])],
            [undefined, (value) => calls.push(['skipped', value])],
            ['', (value) => calls.push(['last', value])],
        ]);

        assert.deepEqual(calls, [['first', false], ['last', '']]);
    });
});
