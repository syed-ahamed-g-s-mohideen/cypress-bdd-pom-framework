const YES_NO = { yes: true, no: false };

/**
 * Reads "yes" or "no".
 * @param {string} word - Cell text.
 * @param {string} key - Option name.
 * @returns {boolean} Flag.
 */
function toFlag(word, key) {
    if (!Object.hasOwn(YES_NO, word)) {
        throw new Error(`${key} must be "yes" or "no", got "${word}".`);
    }
    return YES_NO[word];
}

/**
 * Splits a comma list.
 * @param {string} word - Cell text.
 * @returns {string[]} Items.
 */
function toList(word) {
    return word === '' ? [] : word.split(',').map((item) => item.trim());
}

/**
 * Reads "none" as `false`.
 * @param {string} word - Cell text.
 * @returns {string | false} Value.
 */
function noneToFalse(word) {
    return word === 'none' ? false : word;
}

// Cells that are not plain text.
const CONVERTERS = {
    acceptTerms: toFlag,
    dismissConfirmation: toFlag,
    iceCreamLover: toFlag,
    purchase: toFlag,
    submit: toFlag,
    termsAccepted: toFlag,
    disabledStatuses: toList,
    enabledStatuses: toList,
    suggestions: toList,
    validationErrors: toList,
    confirmation: noneToFalse,
    status: noneToFalse,
};

/**
 * Converts a cell to its option value.
 * @param {string} key - Option name.
 * @param {string} word - Cell text.
 * @returns {string | boolean | string[]} Value.
 */
function toValue(key, word) {
    return Object.hasOwn(CONVERTERS, key) ? CONVERTERS[key](word, key) : word;
}

/**
 * Converts a two column table into page method options.
 * @param {Record<string, string>} row - Table cells by option.
 * @returns {Record<string, string | boolean | string[]>} Options.
 */
export function toOptions(row) {
    return Object.fromEntries(Object.entries(row).map(([key, word]) => [key, toValue(key, word)]));
}

/**
 * Converts cart table rows to numeric items.
 * @param {Array<Record<string, string>>} rows - Table rows.
 * @returns {Array<{product: string, quantity: number, price: number, total: number}>} Cart items.
 */
export function toCartItems(rows) {
    return rows.map((row) => ({
        product: row.product,
        quantity: Number(row.quantity),
        price: Number(row.price),
        total: Number(row.total),
    }));
}
