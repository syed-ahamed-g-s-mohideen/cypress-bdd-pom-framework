/**
 * Replaces the text of a box and verifies what it then holds.
 * @param {() => Cypress.Chainable<JQuery<HTMLElement>>} getBox - Finds the box, afresh for each command.
 * @param {string} value - Text to type, or `''` to leave the box empty.
 * @returns {void}
 */
export function replaceText(getBox, value) {
    getBox().clear();
    if (value !== '') {
        getBox().type(value);
    }
    getBox().should('have.value', value);
}
