Feature: Buying phones from the shop
    A shopper adds phones to the cart, checks out and has them delivered.

    @smoke
    Scenario: The cart shows quantities, prices and the total for the added phones
        Given I have added these products to the cart:
            | iphone X       |
            | Samsung Note 8 |
        When I open the cart
        Then the cart lists these items:
            | product        | quantity | price  | total  |
            | iphone X       | 1        | 100000 | 100000 |
            | Samsung Note 8 | 1        | 85000  | 85000  |
        And the cart total is 185000

    @smoke @regression
    Scenario: The shopper orders the phones for delivery
        Given my cart holds:
            | iphone X       |
            | Samsung Note 8 |
        When I check out
        And I choose "India" as the delivery country
        And I accept the terms and conditions
        And I place the order
        Then I see the order confirmation "Thank you! Your order will be delivered in next few weeks"

    # The order should wait for the terms. This shop takes it without them.
    @smoke @regression @known-defect
    Scenario: Known defect: an order is taken without accepting the terms
        Given my cart holds:
            | iphone X |
        When I check out
        And I choose "India" as the delivery country
        And I place the order
        Then I see the order confirmation "Thank you! Your order will be delivered in next few weeks"

    @smoke @regression
    Scenario: An unsupported delivery country is not offered
        Given my cart holds:
            | iphone X       |
            | Samsung Note 8 |
        When I check out
        And I search for "Atlantis" as the delivery country
        Then no delivery country suggestions are shown
