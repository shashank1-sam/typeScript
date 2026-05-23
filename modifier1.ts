class Person {
  // TypeScript automatically creates and assigns this.age
  constructor(private age: number) {}

  public getAge(): number {
    return this.age;
  }
}
class Employee extends Person {
  constructor(age: number, public employeeId: string) {
    super(age); // Call the constructor of the parent class (Person) to initialize age
  }
}

const p = new Person(25);
console.log(p.getAge()); // Outputs: 25
 // ✅ prints 25
// console.log(p.age);      // ❌ Error: 'age' is private
const e = new Employee(30, "E123");
console.log(e.getAge()); // Outputs: 30
 // ✅ prints 30
console.log(e.employeeId); // Outputs: E123 // ✅ prints E123
// console.log(e.age);      // ❌ Error: 'age' is private, even in subclass 