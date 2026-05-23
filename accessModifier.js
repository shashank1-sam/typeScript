"use strict";
class ModifierExample {
    publicProperty; // Accessible from anywhere
    privateProperty; // Accessible only within the class
    protectedProperty; // Accessible within the class and its subclasses
    constructor(publicProperty, privateProperty, protectedProperty) {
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
    constructor(publicProperty, privateProperty, protectedProperty) {
        super(publicProperty, privateProperty, protectedProperty); // Call the constructor of the parent class to initialize properties
    }
    displayProtectedProperty() {
        console.log(`Accessing Protected Property from Derived Class: ${this.protectedProperty}`); // This is valid because protectedProperty is accessible in the derived class
        console.log(`Accessing Protected Property from Derived Class: ${this.privateProperty}`); // This will cause an error because privateProperty is not accessible in the derived class    
    }
}
let example = new ModifierExample("Public Value", "Private Value", "Protected Value");
example.displayProperties();
let derivedExample = new DerivedExample("Public Value", "Private Value", "Protected Value");
derivedExample.displayProperties();
derivedExample.displayProtectedProperty();
