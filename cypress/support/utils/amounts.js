/**
 * Extracts the integer rupee amount from a currency label such as "₹. 100000", keeping a leading minus sign.
 * @param {string} text - Displayed price or total text.
 * @returns {number} Parsed integer amount.
 */
export function parseAmount(text) {
    const digits = text.replaceAll(/[^\d-]/g, '');
    return Number(digits);
}
