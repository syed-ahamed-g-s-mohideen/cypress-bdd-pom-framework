/**
 * Replaces a box's text and verifies it.
 * @param {() => Cypress.Chainable<JQuery<HTMLElement>>} getBox - Re-queries the box.
 * @param {string} value - Text; `''` empties.
 */
export function replaceText(getBox, value) {
    getBox().clear();
    if (value !== '') {
        getBox().type(value);
    }
    getBox().should('have.value', value);
}
