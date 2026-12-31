const YES_NO = { yes: true, no: false };

// Keys of a feature table by what their words stand for.
const FLAG_KEYS = ['acceptTerms', 'dismissConfirmation', 'iceCreamLover', 'purchase', 'submit', 'termsAccepted'];
const LIST_KEYS = ['disabledStatuses', 'enabledStatuses', 'suggestions', 'validationErrors'];
const NONE_KEYS = ['confirmation', 'status'];

/**
 * Turns one word of a feature table into the value a page method takes.
 * @param {string} key - The option named in the first column.
 * @param {string} word - The second column.
 * @returns {string | boolean | string[]} A boolean for "yes" and "no" keys, a list for comma separated keys, `false`
 *     for "none" where nothing can be chosen or shown, and otherwise the word itself.
 * @throws {Error} When a "yes" or "no" key is given another word.
 */
function toValue(key, word) {
    if (FLAG_KEYS.includes(key)) {
        if (!Object.hasOwn(YES_NO, word)) {
            throw new Error(`${key} must be "yes" or "no", got "${word}".`);
        }
        return YES_NO[word];
    }
    if (LIST_KEYS.includes(key)) {
        return word === '' ? [] : word.split(',').map((item) => item.trim());
    }
    return NONE_KEYS.includes(key) && word === 'none' ? false : word;
}

/**
 * Turns a two column feature table into the options object of a `configure...` or `check...` page method.
 * @param {Record<string, string>} row - Option names mapped to the words in the feature.
 * @returns {Record<string, string | boolean | string[]>} The same keys with their values converted.
 */
export function toOptions(row) {
    return Object.fromEntries(Object.entries(row).map(([key, word]) => [key, toValue(key, word)]));
}

/**
 * Turns the rows of a cart table, where every cell is text, into cart items with numbers.
 * @param {Array<Record<string, string>>} rows - Rows with the columns product, quantity, price and total.
 * @returns {Array<{product: string, quantity: number, price: number, total: number}>} The items the cart page takes.
 */
export function toCartItems(rows) {
    return rows.map((row) => ({
        product: row.product,
        quantity: Number(row.quantity),
        price: Number(row.price),
        total: Number(row.total),
    }));
}
