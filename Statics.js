"use strict";
class Myproduct {
    pname;
    price;
    constructor(pname, price) {
        this.pname = pname;
        this.price = price;
    }
    static companyName = "TechStore";
    static getCompanyName() {
        return Myproduct.companyName;
    }
    display() {
        console.log(`Product Name: ${this.pname}, Price: ${this.price}, Company: ${Myproduct.companyName}`);
    }
}
let product2 = new Myproduct("Smartphone", 499.99);
product2.display();
console.log(Myproduct.getCompanyName());
Myproduct.companyName = "GadgetWorld";
console.log(Myproduct.getCompanyName());
