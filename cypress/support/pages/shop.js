import shopSelectors from '../helpers/shop'
import shopConstants from '../static/shop'

class Shop {
    visit() {
        cy.visit(shopConstants.url);
    }

    getProduct(itemName) {
        return cy.contains(shopSelectors.productCard, itemName)
    }

    addItem(itemName) {
        this.getProduct(itemName).find(shopSelectors.addToCartButton).click();
    }

    proceedToCheckout() {
        cy.get(shopSelectors.checkoutButton).click();
    }

    confirmPayment() {
        cy.get(shopSelectors.confirmCheckoutButton).click();
    }

    enterCountryDetails(country) {
        cy.get(shopSelectors.countryInputField).type(country);
    }

    selectCountry(country) {
        cy.contains(shopSelectors.countryDropdownValue, country).click();
    }

    checkTermsAndConditions() {
        cy.contains(shopSelectors.termsAndConditionCheckbox, shopConstants.termsAndConditionText).click();
    }

    purchase() {
        cy.get(shopSelectors.purchaseButton).click();
    }

    success() {
        cy.get(shopSelectors.successMessageAlert).contains(shopConstants.successMessageText);
    }
}

export default Shop;