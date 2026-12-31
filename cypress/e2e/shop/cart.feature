Feature: Cart pricing and edits
    Shoppers can change quantities and remove items, and the cart recalculates
    row subtotals and the grand total immediately.

    @smoke @regression
    Scenario Outline: Changing a product's quantity recalculates its row total and the cart total
        Given I have added "<product>" to the cart
        When I open the cart
        And I set the quantity of "<product>" to <quantity>
        Then the cart shows "<product>" with quantity <quantity>, price <price> and row total <total>
        And the cart total is <total>

        Examples:
            | product        | price  | quantity | total  |
            | iphone X       | 100000 | 2        | 200000 |
            | Samsung Note 8 | 85000  | 3        | 255000 |
            | Nokia Edge     | 65000  | 2        | 130000 |
            | Blackberry     | 50000  | 4        | 200000 |

    @smoke @regression
    Scenario: Removing one phone updates the remaining items and total
        Given I have added these products to the cart:
            | iphone X       |
            | Samsung Note 8 |
            | Blackberry     |
        When I open the cart
        And I remove "Samsung Note 8" from the cart
        Then the cart lists these items:
            | product    | quantity | price  | total  |
            | iphone X   | 1        | 100000 | 100000 |
            | Blackberry | 1        | 50000  | 50000  |
        And the cart total is 150000

    @regression
    Scenario: Removing the last phone empties the cart and resets the total to zero
        Given I have added "Blackberry" to the cart
        When I open the cart
        And I remove "Blackberry" from the cart
        Then the cart is empty
        And the cart total is 0

    # A shop should keep the cart. This one loses it, and the scenario records that until it is fixed.
    @regression @known-defect
    Scenario: Known defect: the cart is lost when the shopper continues shopping
        Given I have added "Nokia Edge" to the cart
        When I open the cart
        And I continue shopping
        Then I am back on the shop page with 0 items in the cart
