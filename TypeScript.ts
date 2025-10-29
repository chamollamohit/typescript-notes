// DataTypes - string, number, boolean, null, undefined, array, tupple, object, enum, any, unknow, void, never, union

// Never - never Used for functions that never return as it Never Completes. This means they either:  Throw an error. or  Have an infinite loop.

// Void - void Used as the return type for functions that do not return a value after the function is completed.

// Any - This is the "escape hatch." It tells TypeScript to stop all type-checking for this variable. Use it sparingly, as it removes the benefits of TypeScript.

let anything: any = 4;
anything = "now I'm a string"; // No error
//anything.someRandomMethod(); // No error (but will fail at runtime!)

// Unknow - A safer alternative to any. It means "I don't know the type yet." You must perform a type check (narrowing) before you can use a variable of type unknown.

let notSure: unknown = 4;

// ❌ Error: notSure.toFixed();

if (typeof notSure === "number") {
    // ✅ OK: TypeScript knows it's a number inside this block
    notSure.toFixed();
}

// Type Alias - A type alias in TypeScript is a way to give a new name to any existing type. So that code become clean and reusable
type name = {
    firstName: string;
    lastName: string;
    age: number;
};

// Primitives
type Mystring = string;

//Union Types
type Status = "pending" | "success" | "error";

//Function Types:
type LoggerFn = (message: string) => void;

const fun = (userDetail: name): name => {
    return { firstName: "Mohit", lastName: "CHamolla", age: 24 };
};

// ReadOnly - The readonly keyword in TypeScript makes a property on an object or array immutable, meaning it cannot be changed after it is first assigned. readonly only applies to the first level of an object. If a readonly property is itself an object, the properties inside that inner object can still be changed.
// Readonly prevent property of object from changing/Reasigning and const prevent from asigning new value to variable

type User = {
    readonly id: number; // This property cannot be changed
    username: string;
    isActive: boolean;
};

const trys = { len: 24, age: 52 };
trys.age = 25; // We cannot reassign value to const object but can change property inside it

const myUser: User = {
    id: 12345,
    username: "mohit",
    isActive: true,
};

myUser.isActive = false;
// myUser.id = 24; // Error

const importantNumbers: readonly number[] = [1, 7, 10];

// importantNumbers.push(5);    // Error!
// importantNumbers.pop();      // Error!
// importantNumbers[0] = 2;     // Error!

type Config = {
    readonly id: number;
    readonly settings: {
        theme: string;
    };
};

const myConfig: Config = {
    id: 1,
    settings: {
        theme: "dark",
    },
};

myConfig.settings.theme = "light"; // we can change inner property even after mentioning readonly

// Array

const heros: string[] = []; // it means heros is a array of strings
const power: Array<number> = []; // 2nd way to define array
const user: User[] = []; // it means user is a array of type of User (Object) so its each element should have property defined aboves

user.push({ id: 24, isActive: true, username: "mohit" }); // Each element in user is a object

const num: number[][] = [
    [24, 25],
    [4, 5],
]; // it means num should have array of number inside it and num is also a array

const arr: readonly number[] = [1, 7, 10]; // Readonly array

// Union

type ab = string | number; // a will be either sring or either number

function union(a: ab): ab {
    return 5;
}

// When you have a union type, TypeScript will only let you use methods or properties that are common to all types in the union.

function printId(id: string | number) {
    // ❌ This causes an error!
    // console.log(id.toUpperCase());
    // Error: Property 'toUpperCase' does not exist on type 'number'.
}

// To use type-specific methods (like toUpperCase()), you must first check the type to prove to TypeScript which one it is. This is called type narrowing.

function printIds(id: string | number) {
    if (typeof id === "string") {
        // ✅ Inside this 'if', TypeScript KNOWS id is a string
        console.log(id.toUpperCase());
    } else {
        // ✅ Inside this 'else', TypeScript KNOWS id is a number
        console.log(id);
    }
}

// Note -
const data: number[] | string[] = [1, 2, 3, 4]; // data can be either number array or string array
const data2: number | string[] = 4; // data2 can be either number or string array
const data3: (number | string)[] = [1, 2, "3"]; // data3 will be array in which element can be string or number

// Tuples - A tuple in TypeScript is like a "super-strict" array. It lets you define an array that has:
// 1. A fixed number of elements. We can push or pop element but we should not
// 2. Known types for each element at its specific position.
// Think of it as an array where the order and type of each element matters.

type users = [string, number];
let userss: users = ["Mohit", 25];

// users = [25,"mohit"] Error - Wrong order
// users = ["mohit", 25, true] Error - Boolean type is not defined

// Tuple vs. Array
// string[] (An Array): "I don't care how many elements are in this array, as long as they are all strings."
// [string, number] (A Tuple): "This array must have exactly two elements. The first must be a string, and the second must be a number."

// The type is inferred as [string, (value: string) => void]
// const [names, setName] = useState("Mohit"); Example of tuple

// Enum (enumeration) - is a way to create a named set of constant values.

enum Direction {
    Up, // 0
    Down, // 1
    Left, // 2
    Right, // 3
}

let myDirection: Direction = Direction.Left; // Output - 2

enum Directions {
    Up = 1, // 1
    Down, // 2 (auto-increments from Up)
    Left, // 3
    Right, // 4
}

let myDirections: Directions = Directions.Left; // Output - 3
console.log(Directions[3]); // Output: "Left"

enum Statuss {
    Pending = "PENDING",
    Completed = "COMPLETED",
    Failed = "FAILED",
}

let currentStatus: Statuss = Statuss.Pending;
console.log(currentStatus); // Output: "PENDING"

//Note: String enums do not have a reverse mapping. Statuss["PENDING"] will not give you "Pending".

// const enum - If you want the performance of inlined values and don't need the enum to exist as an object at runtime, you can make it a const enum.

const enum moves {
    Up,
    Down,
}

let move = moves.Up;

// Js Output - let move = 0; // The enum is gone!

// Interface - An interface in TypeScript is a "blueprint" or "contract" that defines the shape of an object. It specifies what properties an object should have and what their data types must be.

// 1. Define the interface (the blueprint)
interface Users {
    name: string;
    id: number;
    password?: string; // Optional property
    start(): string; // Way 1 to define method
    end?: () => string; // Way 2 to define method
}

// 2. Use the interface as a type
const myUsers: Users = {
    name: "Mohit",
    id: 123,
    start: () => {
        return "Hi";
    },
};

// ❌ This will cause an error:
// const badUser: User = {
//   name: "Jane",
//   id: "456" // Error: Type 'string' is not assignable to type 'number'.
// };

// type vs. interface: The Main Differences
// 1. Interfaces are "open": They can be merged. If you define an interface with the same name twice, TypeScript will combine their properties.

interface Box {
    height: number;
}
interface Box {
    width: number;
}

const myBox: Box = { height: 10, width: 20 }; // OK

// 2. Interface can extend another interface but type need to use "&" to use another type

interface Person {
    name: string;
    age: number;
}

// Admin 'inherits' all properties from Person
interface Admin extends Person {
    role: string;
}

const myAdmin: Admin = {
    name: "Mr. Boss",
    age: 42,
    role: "administrator", // This is the new property
};

type Animal = {
    name: string;
};

// Bear contain all property from animal using "&"
type Bear = Animal & {
    honey: boolean;
};

const bear: Bear = { honey: true, name: "mohit" };

// Classes - In TypeScript, a class is a blueprint for creating objects. It bundles data (properties) and functions (methods) that operate on that data into a single, reusable unit.

class firstuser {
    // --- 1. Properties (The data) ---
    // These are the variables that each object instance will have.
    username: string;
    email: string;
    isActive: boolean = true; // You can set default values

    // --- 2. Constructor (The "setup" function) ---
    // This special method runs *once* when you create a new instance.
    // It's used to initialize the properties.
    constructor(name: string, email: string) {
        this.username = name;
        this.email = email;
    }

    // --- 3. Methods (The "actions") ---
    // These are functions that belong to the class.
    greet() {
        console.log(`Hello, my name is ${this.username}`);
    }

    deactivate() {
        this.isActive = false;
        console.log(`${this.username} has been deactivated.`);
    }
}

// --- Using the class (Creating an "instance") ---

// 'newUser' is an "instance" of the 'User' class
const newUser = new firstuser("Mohit", "mohit@example.com");

newUser.greet(); // Output: Hello, my name is Mohit
newUser.deactivate(); // Output: Mohit has been deactivated.
console.log(newUser.isActive); // Output: false

// Key TypeScript Features in Classes
// 1. Access Modifiers
// public (Default): Can be accessed from anywhere (inside or outside the class). You usually don't need to write it. public username: string;

//private: Can only be accessed from inside the class itself and not from any child classes

class Wallet {
    private balance: number = 0; // Can't be touched from outside

    deposit(amount: number) {
        this.balance += amount; // OK (inside the class)
    }
}
const myWallet = new Wallet();
// ❌ Error: myWallet.balance = 100;
// Property 'balance' is private...

// protected: Can be accessed from inside the class and any class that inherits from it (but not from outside).

// 2. Shorthand

class secondUser {
    constructor(
        public username: string,
        public email: string,
        public isActive: boolean = true
    ) {}

    greet() {
        console.log(`Hello, my name is ${this.username}`);
    }

    deactivate() {
        this.isActive = false;
        console.log(`${this.username} has been deactivated.`);
    }
}

const newUsers = new secondUser("Mohit", "mohit@example.com");

newUser.greet(); // Output: Hello, my name is Mohit
newUser.deactivate(); // Output: Mohit has been deactivated.
console.log(newUser.isActive); // Output: false

// Getter and Setter
// get (Getter): Used to read a property's value. It looks like a method but is accessed like a property (no ()).
// set (Setter): Used to change a property's value. It takes the new value as a parameter.

class thirdUser {
    // 1. The private property where the data is actually stored
    private _email: string = "";
    age: number = 24;

    // 2. The PUBLIC SETTER (set)
    // This runs when you try to 'set' user.email
    // setter does not required return type
    public set email(newEmail: string) {
        if (newEmail.includes("@")) {
            // ✅ Validation passed!
            this._email = newEmail;
        } else {
            console.error("Error: Invalid email address!");
        }
    }

    // 3. The PUBLIC GETTER (get)
    // This runs when you try to 'read' user.email
    public get email(): string {
        // You could add logic here, e.g., formatting
        return this._email.toUpperCase();
    }
}

// --- How to use it ---

const fourthUser = new thirdUser();

// This calls the SETTER (set)
fourthUser.email = "mohit@example.com";

// This calls the GETTER (get)
console.log(fourthUser.email); // Output: MOHIT@EXAMPLE.COM

// Now, let's try an invalid value
// This calls the SETTER (set) again
fourthUser.email = "not-an-email"; // Output: Error: Invalid email address!

// This calls the GETTER (get)
// The value didn't change because the setter blocked it
console.log(fourthUser.email); // Output: MOHIT@EXAMPLE.COM

// Implement - It is use to define a interface which will be implemented on class.. you can define more properties but bare minimun interface properties are required

interface logger {
    log(message: string): void;
}

class mohit implements logger {
    log(message: string): void {
        console.log("I am in log");
    } // this satisfy the interface
    logger(message: string): string {
        return "Logger";
    } // extra thing which is not defined in interface
    constructor(public error: string) {}
}

function runLogger(logger: logger) {
    logger.log("Hello, world!");
}

const consolelog = new mohit("no error");
runLogger(consolelog); // Output - "I am in log"
console.log(consolelog.error); // Output - "No error"

// Abstract Classes - Special type of class
// 1. You cannot create a object from this class directly you have to extend it to other class and then create object from that
// 2. abstract method can be declared and no code body is mentioned which ever class inherit abstract class should provide implementation for abstract method
// 3. it can define regular method like a normal class
// 4. A class can extend only one Abstract class

abstract class Shape {
    // A regular property
    constructor(public color: string) {}

    // A regular method (with implementation) that children will inherit
    printInfo(): void {
        console.log(`This is a ${this.color} shape.`);
    }

    // An abstract method (no implementation)
    // This forces any child class to create this method.
    abstract getArea(): number;
}
// const d = new Shape("red") - Error we cannot create a instance from abstract class

class Circle extends Shape {
    constructor(public color: string, public radius: number) {
        super(color); // Call the parent's constructor
    }

    // We MUST provide the 'getArea' implementation
    public getArea(): number {
        return Math.PI * this.radius ** 2;
    }
}

const c = new Circle("red", 10);

// Calling the INHERITED method
c.printInfo(); // Output: This is a red shape.

// Calling the IMPLEMENTED method
console.log(c.getArea()); // Output: 314.159...

// Generics - Generics in TypeScript are a way to create reusable components (like functions, classes, or interfaces) that can work with a variety of types instead of just one.

// 1. We declare a generic type variable 'T' in angle brackets
function identity<T>(arg: T): T {
    return arg;
}

interface Boxes {
    contents: string;
}

// Generic Interface
interface Toy<Type> {
    contents: Type;
}

// --- Option 1: Explicitly pass the type ---
let output1 = identity<string>("hello"); // 'T' is string
// output1 is correctly typed as 'string'

// --- Option 2: Let TypeScript infer the type ---
let output2 = identity(123); // 'T' is inferred as number
// output2 is correctly typed as 'number'

let output3 = identity<Boxes>({ contents: "Toys" });

function getProduct<T>(p: T[]): T {
    return p[0]!; // as we have mentioned return Type be "T" it mean it will retrun a element from T[]
}

// Generic Arrow Function
const getmoreProduct = <T>(p: T[]): T => {
    return p[0]!;
};

// Generic Class
// 'T' is the "type variable" or placeholder
class Box1<T> {
    private contents: T;

    constructor(value: T) {
        this.contents = value;
    }

    // The method also uses 'T'
    public getValue(): T {
        return this.contents;
    }
}

const newBox = new Box1("toy");

// Type Narrowing - Type narrowing is the process TypeScript uses to refine a broad type into a more specific one within a block of code.

// 1. Typeof

function PrintIds(id: string | number) {
    if (typeof id === "string") {
        // ✅ OK!
        // Inside this block, TypeScript KNOWS 'id' is a 'string'.
        // The type has been *narrowed* from (string | number) to just (string).
        console.log(id.toUpperCase());
    } else {
        // Inside this block, TypeScript KNOWS 'id' must be a 'number'.
        console.log(id.toFixed(2));
    }
}

// 2. In operator - The in operator is a JavaScript operator that TypeScript uses for type narrowing. It checks if an object has a specific property by its string name.

interface Dog {
    breed: string;
    bark(): void;
    dogName: string;
}

interface Cat {
    breed: string;
    meow(): void;
    catName: string;
}

// A function that accepts either a Dog or a Cat
function makeSound(animal: Dog | Cat) {
    // We don't know if 'animal' has 'meow' or 'bark' yet

    // We use the 'in' operator to check for a unique property
    if ("meow" in animal) {
        // ✅ OK!
        // Inside this block, TypeScript KNOWS 'animal' is a 'Cat'.
        // The type has been *narrowed* to 'Cat'.
        animal.meow();
        animal.catName;
    } else {
        // ✅ OK!
        // Inside this block, TypeScript knows 'animal' must be a 'Dog'.
        animal.bark();
    }
}

// 3. Instanceof - The instanceof operator is a JavaScript operator that checks if an object is an instance of a specific class (or a class that inherits from it)

class Dog {
    bark() {
        console.log("Woof!");
    }
}

class Cat {
    meow() {
        console.log("Meow!");
    }
}

type Pet = Dog | Cat;

function makePetSound(pet: Pet) {
    if (pet instanceof Dog) {
        // ✅ TypeScript knows 'pet' is a Dog
        pet.bark();
    } else {
        // ✅ TypeScript knows 'pet' must be a Cat
        pet.meow();
    }
}

// Use typeof for primitives: if (typeof x === "string")

// Use in for plain object shapes/interfaces: if ("meow" in animal)

// Use instanceof for classes: if (pet instanceof Dog)

// Type Predicate - A type predicate is a special return type for a function in TypeScript that tells the compiler a value is a more specific type within a certain block of code.

// This is the type predicate function

interface Dog {
    breed: string;
    bark(): void;
}

interface Cat {
    breed: string;
    meow(): void;
}

type Pets = Dog | Cat;

// Its return type is "pet is Cat", not "boolean"
function isCat(pet: Pets): pet is Cat {
    // We return a boolean, but TypeScript
    // understands the special return type.
    return (pet as Cat).meow !== undefined;
}

// --- Now we can use it! ---

function makeSounds(pet: Pets) {
    if (isCat(pet)) {
        // ✅ OK!
        // Inside this 'if' block, TypeScript NOW KNOWS
        // that 'pet' has been narrowed down to a 'Cat'.
        pet.meow();
    } else {
        // ✅ OK!
        // TypeScript knows it must be a 'Dog' here.
        pet.bark();
    }
}
