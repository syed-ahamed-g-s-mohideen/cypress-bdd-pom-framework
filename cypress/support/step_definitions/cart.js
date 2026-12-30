import { Then, When } from '@badeball/cypress-cucumber-preprocessor';
import cartPage from '@pages/cartPage/cartPage.js';

When('I set the quantity of {string} to {int}', (product, quantity) => {
    cartPage.setQuantity(product, quantity);
});

When('I remove {string} from the cart', (product) => cartPage.remove(product));

When('I continue shopping', () => cartPage.continueShopping());

When('I check out', () => cartPage.checkout());

Then('the cart lists these products:', (table) => cartPage.shouldList(table.raw().flat()));

Then('the cart lists these items:', (table) => {
    const items = table.hashes().map((row) => ({
        product: row.product,
        quantity: Number(row.quantity),
        price: Number(row.price),
        total: Number(row.total),
    }));
    cartPage.shouldListItems(items);
});

Then(
    'the cart shows {string} with quantity {int}, price {int} and row total {int}',
    (product, quantity, price, total) => cartPage.shouldShowRow(product, quantity, price, total),
);

Then('the cart total is {int}', (total) => cartPage.shouldShowTotal(total));

Then('the cart is empty', () => cartPage.shouldBeEmpty());
