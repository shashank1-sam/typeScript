class User {
    name:String;
    email: String;
    constructor(name:String, email:String){
        this.name = name;
        this.email = email;
    }
}
class Admin extends User {
    adminLevel: number;
    constructor(name:String, email:String, adminLevel:number){
        super(name, email); // Call the constructor of the parent class (User) to initialize name and email
        this.adminLevel = adminLevel; // Initialize the adminLevel property specific to Admin class
    }
    displayAdminInfo(){
        console.log(`Admin Name: ${this.name}, Email: ${this.email}, Admin Level: ${this.adminLevel}`);
    }
}
let admin1 = new Admin("Alice", "alice@example.com", 5);
admin1.displayAdminInfo();
