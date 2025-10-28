// DataTypes - string, number, boolean, null, undefined, array, tupple, object, enum, any, unknow, void, never, union

// Never - never Used for functions that never return. This means they either:  Throw an error. or  Have an infinite loop.

// Void - void Used as the return type for functions that do not return a value.

// Any - This is the "escape hatch." It tells TypeScript to stop all type-checking for this variable. Use it sparingly, as it removes the benefits of TypeScript.

let anything: any = 4;
anything = "now I'm a string"; // No error
anything.someRandomMethod(); // No error (but will fail at runtime!)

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
// 1. A fixed number of elements.
// 2. Known types for each element at its specific position.
// Think of it as an array where the order and type of each element matters.

let users: [string, number];
users = ["Mohit", 25];
// users = [25,"mohit"] Error - Wrong order
// users = ["mohit", 25, true] Error - Boolean type is not defined

// Tuple vs. Array
// string[] (An Array): "I don't care how many elements are in this array, as long as they are all strings."
// [string, number] (A Tuple): "This array must have exactly two elements. The first must be a string, and the second must be a number."

// The type is inferred as [string, (value: string) => void]
// const [names, setName] = useState("Mohit");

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

//Note: String enums do not have a reverse mapping. Status["PENDING"] will not give you "Pending".

// const enum - If you want the performance of inlined values and don't need the enum to exist as an object at runtime, you can make it a const enum.

const enum moves {
    Up,
    Down,
}

let move = moves.Up;

// Js Output - let move = 0; // The enum is gone!
