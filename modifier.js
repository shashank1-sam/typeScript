"use strict";
class Animal {
    name; // Accessible everywhere
    age; // Accessible only inside Animal
    species; // Accessible inside Animal + subclasses
    constructor(name, age, species) {
        this.name = name;
        this.age = age;
        this.species = species;
    }
    getInfo() {
        return `${this.name} is a ${this.species}.`;
    }
    getAge() {
        return this.age; // Accessing private property internally
    }
}
class Dog extends Animal {
    constructor(name, age) {
        super(name, age, "Dog");
    }
    getDetails() {
        // Accessing protected species and private age via method
        return `${this.name} is a ${this.species} and is ${this.getAge()} years old.`;
    }
}
const myDog = new Dog("Buddy", 3);
console.log(myDog.name); // ✅ Accessible
console.log(myDog.getInfo()); // ✅ Accessible
console.log(myDog.getDetails()); // ✅ Accessible
// console.log(myDog.age);     // ❌ Error: private
// console.log(myDog.species); // ❌ Error: protected
console.log(myDog.getAge()); // ✅ Accessible via method, but not directly // 
