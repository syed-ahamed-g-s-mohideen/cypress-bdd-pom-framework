/**
 * Builds a pattern that matches an element whose whole text is the given one, ignoring the space around it.
 * @param {string} text - The exact text wanted.
 * @returns {RegExp} The anchored pattern.
 */
export function exactText(text) {
    return new RegExp(`^\\s*${Cypress._.escapeRegExp(text)}\\s*$`);
}
