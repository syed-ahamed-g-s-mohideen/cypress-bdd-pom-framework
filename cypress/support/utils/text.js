/**
 * Matches the whole trimmed text.
 * @param {string} text - Wanted text.
 * @returns {RegExp} Anchored pattern.
 */
export function exactText(text) {
    return new RegExp(`^\\s*${Cypress._.escapeRegExp(text)}\\s*$`);
}
