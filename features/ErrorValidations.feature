Feature: Ecommerce Validations

@Validation
Scenario Outline: Incorrect login credentials validation
Given a login to Ecommerce2 application with "<username>" and "<password>"
Then verify error message is displayed

Examples:
    | username                    | password         |
    | praveen.kumar2@example.com  | Password@123     |
    | praveen.kumar34556@example.com  | Password@124 | 