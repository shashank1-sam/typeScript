class Product {
    name:string;
    price:number;
    category:string;;
    rating:number;
    display(){
        console.log(`Name: ${this.name}, Price: ${this.price}, Category: ${this.category}, Rating: ${this.rating}`);
    }
    constructor(){
        this.name = "";
        this.price = 0;
        this.category = "";
        this.rating = 0;
    }
}
let product1 = new Product();
product1.name = "Laptop";
product1.price = 999.99;
product1.category = "Electronics";
product1.rating = 4.5;
product1.display(); 