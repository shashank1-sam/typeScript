class Myproduct{
    pname:string;
    price:number;
    constructor(pname:string, price:number){ // Parameterized constructor to initialize product name and price
        this.pname = pname;
        this.price = price;
    }
    //non parameterized constructor is not allowed in TypeScript if we have a parameterized constructor. If we want to have both, we can use optional parameters or method overloading.
    static companyName:string = "TechStore";
    static getCompanyName():string{
       // return Myproduct.companyName; // We can also access static properties using the class name directly.
         return this.companyName;  // In static methods, 'this' refers to the class itself, so we can use 'this' to access static properties.
    }
    display(){ // Instance method (Non-static Method) to display product details
        console.log(`Product Name: ${this.pname}, Price: ${this.price}, Company: ${Myproduct.companyName}`); // We can access static properties using the class name inside instance methods as well. but we cannot use 'this' to access static properties inside instance methods because 'this' refers to the instance of the class, not the class itself.
    }  
}
let product2 = new Myproduct("Smartphone", 499.99);
product2.display();
console.log(Myproduct.getCompanyName());
Myproduct.companyName = "GadgetWorld";
console.log(Myproduct.getCompanyName());
let product3 = new Myproduct("Tablet", 299.99);
product3.display(); // The static property 'companyName' is shared across all instances of the class, so when we change it, it affects all instances.