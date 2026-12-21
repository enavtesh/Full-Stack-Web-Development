// falsy values :- 
// false , 0 , -0  , BigInt 0n , ""(empty string) , Null , undefined , NaN

// true values :-
// "0" , 'false' (false in the string) , " " (spaces in string) ,[] (empty array) , {} (empty object) , function(){}

const emptyObj = {};

if(Object.keys(emptyObj).length ===0){
    console.log("object is  Empty");
}

// when we run somme operation in web browser then what happen 
// false == 0   // true
// false == ' ' // true
// 0 == ' '     //true

//=================== ============Nullish Coalescing Operator (??) ==============================================

/* 1. it is  used to provide a default value when a variable is null or undefined.

 2. When is it used?
 Imagine you're building a website and a user's name might not be available.
 const userName = undefined;

 console.log(userName ?? "Guest");

 3. Difference between ?? and ||
This is the most important part to understand.

The logical OR operator (||) uses the default value whenever the left side is falsy. That includes 0, false, "",
 null, and undefined.

The nullish coalescing operator (??) uses the default only for null and undefined.

*/

let price = false    // false print
price = 0           // 0 will be print 
price = ""         // empty will be print 
price = undefined // 100 will be print 
price = null     // 100 will be print 
price = 50      // 50 will be print 
console.log(price ?? 100)
console.log(price || 100)  // it will gave 100 in all cases except when price is equal to 50


// == uses with object ==
const obj = {
    name : "navtesh",
    age : 0,
    class : undefined,
    school : null
}

const age = obj.age ?? 18 ;
const Class = obj.class ?? "unknown"
console.log(age);
console.log(Class); // whenevr the value is undefine or null it will print 2nd value
const School =  obj.school ?? undefined
console.log(School) //print null value 


//====== uses with Optional Chaining=====

const Obj = {}
/*
Here:
1. user.address?.city safely returns undefined because address is missing.
2. ?? "Unknown" supplies the default.
Without optional chaining, trying to access user.address.city would throw a TypeError.

*/
const city = obj.address?.city??"unknown"; 
console.log(city);

/*
========= 7. Important syntax rule ============================
You cannot directly mix ?? with || or && without parentheses.
*/
//===Incorrect:===
let a =23, b = null;

// const result = a ?? b || c; // error

//=== Correct:===
const Result = (a ?? b) || c;



// ======================================== Ternary Operator ====================================================

// condition ? true : false

const iceTea = 100 ;
iceTea >=80 ? console.log("More then 80") : console.log("less then 80")