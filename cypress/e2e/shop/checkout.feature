Feature: Buying phones from the shop
    A shopper adds phones to the cart, checks out and has them delivered.

    Background:
        Given I am on the shop page
        When I add these products to the cart:
            | iphone X       |
            | Samsung Note 8 |
        And I open the cart

    @smoke
    Scenario: The cart lists what the shopper added
        Then the cart lists these products:
            | iphone X       |
            | Samsung Note 8 |

    @smoke @regression
    Scenario: The shopper orders the phones for delivery
        When I check out
        And I choose "India" as the delivery country
        And I accept the terms and conditions
        And I place the order
        Then I see the order confirmation "Thank you! Your order will be delivered in next few weeks"
