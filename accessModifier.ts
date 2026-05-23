class ModifierExample
 {
    public publicProperty: string; // Accessible from anywhere
    private privateProperty: string; // Accessible only within the class
    protected protectedProperty: string; // Accessible within the class and its subclasses
    constructor(publicProperty: string, privateProperty: string, protectedProperty: string) {
        this.publicProperty = publicProperty;
        this.privateProperty = privateProperty;
        this.protectedProperty = protectedProperty;
    }
    displayProperties() {
        console.log(`Public Property: ${this.publicProperty}`);
        console.log(`Private Property: ${this.privateProperty}`);
        console.log(`Protected Property: ${this.protectedProperty}`);
    }
}
class DerivedExample extends ModifierExample {
    constructor(publicProperty: string, privateProperty: string, protectedProperty: string) {
        super(publicProperty, privateProperty, protectedProperty); // Call the constructor of the parent class to initialize properties
    }
    displayProtectedProperty() {
        console.log(`Accessing Protected Property from Derived Class: ${this.protectedProperty}`);// This is valid because protectedProperty is accessible in the derived class
        // console.log(`Accessing Protected Property from Derived Class: ${this.privateProperty}`); // This will cause an error because privateProperty is not accessible in the derived class    
    }
}


let example = new ModifierExample("Public Value", "Private Value", "Protected Value");
example.displayProperties();
let derivedExample = new DerivedExample("Public Value", "Private Value", "Protected Value");
derivedExample.displayProperties();
derivedExample.displayProtectedProperty();