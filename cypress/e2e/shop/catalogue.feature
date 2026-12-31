Feature: Product catalogue
    A shopper sees four phones, and pays for them what the cart says.

    # The cards show dollars and the cart charges rupees, so a shopper cannot know the price before adding.
    @regression @known-defect
    Scenario: Known defect: every phone is offered at a price the cart does not charge
        Given I am on the shop page
        Then the shop offers these products:
            | name           | price  |
            | iphone X       | $24.99 |
            | Samsung Note 8 | $24.99 |
            | Nokia Edge     | $24.99 |
            | Blackberry     | $24.99 |
        When I add "iphone X" to the cart
        And I open the cart
        Then the cart shows "iphone X" with quantity 1, price 100000, row total 100000 and cart total 100000
