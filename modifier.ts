class Animal {
  public name: string;       // Accessible everywhere
  private age: number;       // Accessible only inside Animal
  protected species: string; // Accessible inside Animal + subclasses

  constructor(name: string, age: number, species: string) {
    this.name = name;
    this.age = age;
    this.species = species;
  }

  public getInfo(): string {
    return `${this.name} is a ${this.species}.`;
  }

  public getAge(): number {
    return this.age; // Accessing private property internally
  }
}

class Dog extends Animal {
  constructor(name: string, age: number) {
    super(name, age, "Dog");
  }

  public getDetails(): string {
    // Accessing protected species and private age via method
    return `${this.name} is a ${this.species} and is ${this.getAge()} years old.`;
  }
}

const myDog = new Dog("Buddy", 3);
console.log(myDog.name);       // ✅ Accessible
console.log(myDog.getInfo());  // ✅ Accessible
console.log(myDog.getDetails());// ✅ Accessible
// console.log(myDog.age);     // ❌ Error: private
// console.log(myDog.species); // ❌ Error: protected
console.log(myDog.getAge());            // ✅ Accessible via method, but not directly // 