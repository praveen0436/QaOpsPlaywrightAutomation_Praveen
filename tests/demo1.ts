import { expect, type Locator, type Page } from '@playwright/test';

let message1: string = "Hello";
message1 = "2";
console.log(message1);
let age1: number = 20;
console.log(age1);
let isActive1: boolean = true;
let numbers1: number[] = [1, 2, 3, 4, 5];
let data: any = 10;
data = "this could be any type of data";

function add1(a: number, b: number): number {
    return a + b;
}
add1(3, 4);

let employee: { name: string, age: number } = { name: "Praveen", age: 34 }
console.log(employee)

class CartPage {
    page: Page
    cartProducts: Locator
    productsText: Locator
    cart: Locator
    orders: Locator
    checkout: Locator

    constructor(page: any) {
        this.page = page;
        this.cartProducts = page.locator("div li").first();
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");
        this.orders = page.locator("button[routerlink*='myorders']");
        this.checkout = page.locator("text=Checkout");
    }

}