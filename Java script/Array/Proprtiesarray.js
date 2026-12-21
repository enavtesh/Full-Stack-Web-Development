// Properties of arrays in JavaScript



// Length of an array :
const arr7=[1,2,3,4,5,6,7,8,9];

console.log(arr7.length); // it will return the length of an array
console.log(arr7[0]); // it will return the first element of an array)
console.log(arr7.length-1); // it will return the last element of an array

// Type of an array:
const arr1=[1,2,3,4,5,6,7,8,9];
const arr2=["navtesh",21,null,undefined,true];
console.log(typeof arr); // it will return the type of an array as object

console.log(typeof arr1);
console.log(typeof arr2);

// Check if an array is an array:
console.log(Array.isArray(arr1)); // it will return true if arr1 is an array otherwise false




                                                                                                                                              
// Looping in array using for loop:

const fruits = ["Banana", "Orange", "Apple", "Mango"];
let fLen = fruits.length;

let text = "<ul>";
for (let i = 0; i < fLen; i++) {
  text += "<li>" + fruits[i] + "</li>";
}
text += "</ul>";

console.log(text);


// sorting of an array:


//============= Array literals ===================

let array = ["hello" , "my" , "name" , "is","nar"]
console.log(array[0]) //first element
console.log(array) // whole array print

let arr = ["heloo" ,  , "my"]
console.log(arr); // write whole arr
console.log(arr[1]); //undefined
console.log(arr.length); //3


let ARR = [ , "hello" , , "my" , undefined];
console.log(ARR)
console.log(ARR[0]);
console.log(ARR[0] , ARR.length , ARR[1] );


// ==== how does map work in an array literals======

const arr3 =["hello" , , "nar"]
const result = arr3.map((item)=> item.toUpperCase());
console.log(result); // it will return whole array with uppercase also shows empty value


const arr4 = ["hello" , undefined , "nar"];
console,log(arr4.map((item)=>item.toUpperCase()));  // it will throw an error