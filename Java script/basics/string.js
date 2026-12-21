// String : string is a sequence of characters 
//  string interpolation : embedding variables inside string
const name = "navtesh-rathod"
const gameName = "pubg";
// for string decleration we can also use these method as a object 

// const gameName = new String("pubg");
const repoCount = 50 ;

// using batcktick 
const aboutMe = ' my name is ${name} and i play ${gameName} and my repo is ${repoCount}';
console.log(aboutMe);

//  fo raccessing the key value from string we use 2 method
console.log(gameName[0]);
// another method 
console.log(gameName.charAt(4));

// for calculating the length of string we use .length method
console.log(gameName.length);

//calculating the index of string we use .indexOf method 
console.log(name.indexOf('e'));

// to calculating the uppeprcase and LOwercase we use .toUpperCase and .toLowerCase method
console.log(name.toUpperCase());

console.log(gameName.toLowerCase());

// substring : it is used to extract the part of string
console.log(name.substring(0,4));

// slice : it is also used to extract the part of string
// difference between slice and substring is that slice can take negative index

console.log(name.slice(-8,4));

// getting the spaces in the string we used trim method 
const newStringOne = "     navtesh rathod    ";
console.log(newStringOne);
console.log(newStringOne.trim());

const newName = "hello          world";
console.log(newName.trim().replace(/\s+/g," "));

// Url String
const url = "https://navtesh.com/about";
console.log(url.replace('navtesh , navtesh rathod'));


//  checking the value us included or not
console.log(url.includes('nav'));  //true or false


// converting an string into an array using split
console.log(name.split('-')); //["navtesh" ,"rathod"]
