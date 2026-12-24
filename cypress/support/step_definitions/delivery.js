import { Then, When } from '@badeball/cypress-cucumber-preprocessor';
import deliveryPage from '@pages/deliveryPage/deliveryPage.js';

When('I choose {string} as the delivery country', (country) => deliveryPage.chooseCountry(country));

When('I accept the terms and conditions', () => deliveryPage.acceptTerms());

When('I place the order', () => deliveryPage.purchase());

Then('I see the order confirmation {string}', (message) => deliveryPage.shouldConfirm(message));
