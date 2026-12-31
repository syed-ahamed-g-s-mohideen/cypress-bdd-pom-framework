/**
 * Parses a rupee label such as "₹. -100".
 * @param {string} text - Price label.
 * @returns {number} Signed amount.
 */
export function parseAmount(text) {
    const digits = text.replaceAll(/[^\d-]/g, '');
    return Number(digits);
}
