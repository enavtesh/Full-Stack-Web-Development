//  Num : if we want to convert the number into string we use toString method 

const score = 100;
console.log(score);
 
const balance = new Number(200.0986575); // created a number as an objectusing new keyword 
console.log(balance);


// converting number into string
console.log(balance.toString());

console.log(balance.toString().length); //finding the length of number after converting into string

// converting number into fixed number like if example we have 200.0986575 and we want to convert 
// it into 200.09 then we use toFixed method
//it is mostly used in ecommerce site
console.log(balance.toFixed(2));


// precision : it is used to limit the number of significant digit
const otherNmmber = 123.534543;
console.log(otherNmmber.toPrecision(4));
console.log(otherNmmber.toPrecision(3))
console.log(otherNmmber.toPrecision(2)); // it give value in exponential term


// toLocalString : it is used to convert the number into local format
const otherNumber1 = 123366.32858;
console.log(otherNumber1.toLocaleString('en-IN')); // it will convert the number into indian format with comma

// ++++++++++++++++++++++++++++++MATH IN JS+++++++++++++++++++++++++++
// Math : it is a built in object that has properties and methods for mathematical constants and functions

console.log(Math.abs(-5)); // it is used to convert the negative number into positive number
console.log(Math.round(4.6)); // it is used to round the number
console.log(Math.ceil(4.1)); // it is used to round the number upward to its nearest integer
console.log(Math.floor(4.9)); // it is used to round the number downward to its nearest integer
console.log(Math.min(0,150,30,20,-8,-200)); // it is used to find the minimum number
console.log(Math.max(0,150,30,20,-8,-200)); // it is used to find the maximum number


// random : it is used to generate the random number between 0 and 1
console.log(Math.random()); // it will generate the random number between 0 and 1
console.log(Math.random()*10); // it will generate the random number between 0 and 10

/* it will generate the random number between 1 and 10 we add +1 bc'z we want to 
 start from 1 not 0
*/
console.log((Math.random()*10)+1); 

/* it will generate the random number between 1 and 10 we add +1 bc'z we want to
 start from 1 not 0 and we use floor method to round the number downward to its nearest integer
*/
console.log(Math.floor(Math.random()*10)+1);

/*
    it will generate the random number between 10 and 20 we add +1 bc'z we want to
    start from 10 not 0 and we use floor method to round the number downward to its nearest integer
    */
const max=20;
const min=10;
 console.log(Math.random()*(max-min+1)+min); // it will generate the random number between min and max
 