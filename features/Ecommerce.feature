Feature: Ecommerce Validations

@Regression
Scenario: Placing the order
Given a login to ecommerce application with "praveen.kumar2@example.com" and "Password@123"
When you add "ZARA COAT 3" to cart
Then verify cart page should display "ZARA COAT 3" successfully
When you enter valid details and Place the order
Then verify placed order is present in order history page

@Validation
Scenario Outline: Incorrect login credentials validation
Given a login to Ecommerce2 application with "<username>" and "<password>"
Then verify error message is displayed

Examples:
    | username                    | password         |
    | praveen.kumar2@example.com  | Password@123     |
    | praveen.kumar34556@example.com  | Password@124 | 