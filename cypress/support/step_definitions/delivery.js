import { Then, When } from '@badeball/cypress-cucumber-preprocessor';
import deliveryPage from '@pages/deliveryPage/deliveryPage.js';

When('I choose {string} as the delivery country', (country) => deliveryPage.chooseCountry(country));

When('I search for {string} as the delivery country', (country) => deliveryPage.searchCountry(country));

When('I accept the terms and conditions', () => deliveryPage.acceptTerms());

When('I place the order', () => deliveryPage.purchase());

Then('I see the order confirmation {string}', (message) => deliveryPage.shouldConfirm(message));

Then('no delivery country suggestions are shown', () => deliveryPage.shouldOfferNoCountries());
