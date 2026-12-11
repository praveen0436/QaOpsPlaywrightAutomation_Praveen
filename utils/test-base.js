const base = require('@playwright/test');

exports.customtest = base.test.extend({
  testDataForOrder:{
    username: "praveen.kumar@example.com",
    password: "Password@123",
    productName: "ZARA COAT 3"
  }
});