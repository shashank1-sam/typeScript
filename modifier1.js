"use strict";
class Person {
    age;
    // TypeScript automatically creates and assigns this.age
    constructor(age) {
        this.age = age;
    }
    getAge() {
        return this.age;
    }
}
const p = new Person(25);
console.log(p.getAge()); // Outputs: 25
// ✅ prints 25
// console.log(p.age);      // ❌ Error: 'age' is private
