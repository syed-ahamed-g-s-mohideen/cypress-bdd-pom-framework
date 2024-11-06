const { termsAndConditionText } = require("../static/shop");

const shopSelectors = {
    productCard: 'app-card',
    addToCartButton: 'button',
    checkoutButton: 'a.btn-primary',
    confirmCheckoutButton: 'button.btn-success',
    countryInputField: '#country',
    countryDropdownValue: '.suggestions a',
    termsAndConditionCheckbox: '.checkbox.checkbox-primary',
    purchaseButton: '[type="submit"]',
    successMessageAlert: '.alert.alert-success.alert-dismissible'
}

module.exports = shopSelectors;