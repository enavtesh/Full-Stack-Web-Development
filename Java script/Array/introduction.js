// Array : it is used to store the multiple values of different objects in a single variable

//  There are multpile of creation of array
/*
 1) using array literal: 
 it is most commonly used array type , and we can use multiple data types in a single array 
 2) using new keyword:
3) using Array.of() method:
4) using Array.from() method:

3) Array is resizable in Js we can add value in same array.

4) if we done any copy operation in Js 
it creates "Shallow" copies "rather" then "deep copies"

Shallow copies =>a shallow copies of an object is a copy whose properties shares the same refrences 
(if we change in copies of an array then it will also change in original array ) .

Deep copies => properties do not share the same refrences 
*/
const arr = [1,2,3,4,5,6];
console.log(arr);
const arr1 = ["navtesh", 21, null, undefined, true];
console.log(arr1);



// using new keyword as constructor: 
// use these array if you want to define the size of array , kabhi kabhi undefined values bhi deta h 

const arr3 = new Array(5); // it will create the array of size 5 with empty values 
const arr4 = new Array(1,2,3,4,5); // it will create the array of size 5 with values 1,2,3,4,5
const Arr = new Array(5).fill(0) // here it fill all indices with 0 value


// Array.of() method : it is used to create the array of multiple values
let a = Array.of(5);      // ✅ [5]
let b = Array.of(1, 2, 3); // ✅ [1, 2, 3]
 new Array(5)

let c= new Array(5); // ❗ [ <5 empty items> ]
//  Confusion hoti hai: new Array(5) length set karta hai, values nahi deta
//  Array.of(5) safe hai, kyunki wo value le raha hai, length nahi





// Array.from() – Powerful for conversions
let arr6 = Array.from("hello"); // ['h', 'e', 'l', 'l', 'o']
/* Use Kab Karein?
 Jab tum string, set, map ya kisi array-like cheez ko array mein convert karna chahte ho
 Jab tum mapping bhi saath mein karna chahte ho:
 */




//  note : useful method of array decleartion using literal method only.\

// hanging value of an array
const cars = ["Saab", "Volvo", "BMW"];
cars[0] = "Opel";
console.log(cars);



//  type of array 
console.log(typeof cars); // it will show object because array is a type of object

const arr5 = [1,2,3,4,5];
console.log(Array.isArray(arr5)); // it will check the array or not and return boolean value


