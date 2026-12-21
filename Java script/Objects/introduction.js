
//1. Object Kya Hota Hai?
/*
👉 Definition:
 JavaScript mein object ek aisi cheez hoti hai jisme key-value pairs ke form mein data store hota hai.
 Each key (property name) ke saath ek value hoti hai.
*/
// Example:

const student = {
  name: "Navtesh",
  age: 20,
  course: "B.Tech"
};

/*
yeah
name, age, course → keys (properties) hain

"Navtesh", 20, "B.Tech" → values hain

----------------------Why Use Objects?----------------------

Objects ka use hum tab karte hain jab humein related data ko ek saath group karna hota hai.

For example, agar hum ek student ke baare mein information store karna chahte hain, toh hum uske naam, age,
 aur course ko ek object mein store kar sakte hain.

--------------------------NOTED------------------------
Note:
1) You should declare objects with the const keyword.

2) When an object is declared with const, you cannot later reassign it to point to a different variable.

3) It does not make the object unchangeable. You can still modify its properties and values. 

----------------------Creating an Object :----------------------
 
1) USing Object Literals:

An object literal is a concise way to create an object.
An object literal is a list of  " key : value "    pairs inside curly braces { }:
EX:
{firstName:"John", lastName:"Doe", age:50, eyeColor:"blue"}
In object terms, the key : value pairs are the object properties.
*/

// Spaces and line breaks are not important. An object literal can span multiple lines:

// EX   
// Create an Object
const Person = {
  firstName: "John",
  lastName: "Doe",
  age: 50,
  eyeColor: "blue"
};

// 2) Using empty object and adding properties later:

// EX

// Create an Object using constructor :
const person = {};

// Add Properties
person.firstName = "John";
person.lastName = "Doe";
person.age = 50;
person.eyeColor = "blue";

// 3) Using NEW Keyword Object:

// EX

// Create a new JavaScript object using new Object():

// Create an Object
const person = new Object({
  firstName: "John",
  lastName: "Doe",
  age: 50,
  eyeColor: "blue"
});

// using constructor function to create an object:

/*//The" new " keyword creates a new object and calls the constructor function with this referring to that new object.
 
This pattern is useful when you need to create multiple objects with the same structure. JavaScript classes offer 
another common approach, covered later in the learning path.
*/
function Student(name ,age){
  this.name(name);
  this.age(age);
}

const student1 = new Student("akhil" , 21);
const student2  = new Student("bharti" , 34);

console.log(student1);
console.log(student2);