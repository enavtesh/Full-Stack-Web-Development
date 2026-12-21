// ************************************ literals *********************************
// =============Numeric literals========
// A numeric literal is simply a number written directly in your code.

// const a = 5;
// const b = 4;
// let c = 7;
// console.log(a , b ,c);

// conversion into 

// // 1) decimal  = > base 10

// const n = 9;
// console.log(n);

// // 2) binary => base 2 , use prefix 0b , use (0,1) as a digit

// let d = 0b101
// console.log(d);   

// // 3) octal => base 8 , use prfix 0o , use(0-7) as digit
// let o = 0o105
// console.log(o);

// // 4) Hexadecimal =>  base 16 , use prefix 0x , use(0-9) and A-F 
// let f = 0xFA
// console.log(f);


// ==============Floating point Literals=======

// exponent notation 
//  const A = 3.1e+10; //310000000000 
//  const B = 2e3 // => 2*10^3
//  const C = 2e+3 // => 2*10^3
//  const D = 2e-3; // => 2*(10^-3)
//  const E = 3.1E3 // => 3.1*10^3 

// ================Object Literals===============

// how we can create an object
const car = {
    name : "toyota",
    price : 1000,
    car_model : "2027",
    color : "red"
};
// console.log(car)
// console.log(car.name , car.color,car.car_model)
// console.log(car["price"] , car["name"] , car["color"])


// writing a code for selling honda car or not 

// const sales = "Toyota";

// function carTypes(name) {
//     //ternary operator
//     return name === "Honda"
//         ? name
//         : `Sorry, we don't sell ${name}.`;
// }

// const CAR = {
//     myCar: "Saturn",
//     getCar: carTypes("Honda"),
//     special: sales,
//     get2ndcar : carTypes("BMW")
// };

// console.log(CAR.myCar);  // Saturn
// console.log(CAR.getCar); // Honda
// console.log(CAR.special); // Toyota
// console.log(CAR.get2ndcar);

// string and object literals 