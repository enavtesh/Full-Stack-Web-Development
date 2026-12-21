// "use strict"; // treat all js code as a newer version it only written at the top of the page

// let  x = 10;
// console.log(x);

// we are using nodejs ,not browser 
// alert("hello") 


// const { renderToReadableStream } = require("react-dom/server.browser");

// const { StrictMode } = require("react")

// console.log("hello world");

// const Name = "Navtesh"
// const accountId = 12345
// let Password = "34567"
// let city = "kota"
// let state = "Rajasthan"


// console.log(5+2)
// console.log("my name is",Name)

// let age = 21
// age = 22   // varibale updated automaticaly

// console.log("my age is")

// // if you want to show at one place then we use table keyword
// console.table([Name ,accountId,Password,city,state])






 
//  *************************conversion in Js************************************

// ++++++Important + NOTES++++++++++++
/*
"33" =>33  (convert)
"33abc" => Nan
Null => 0 (convert)
Undefine => Nan
Boolean => 0/1 (convert)
boolean(empty) => false
boolean("navtesh") => true

*/

// let marks = 33
// console.log(typeof(marks));


// let score = "33"
// console.log(typeof score)
// let replace  = Number(score)
// console.log(typeof replace)


// score = "33abc"
// let Change = Number(score)
// console.log(typeof Change)
// console.log(Change)


// let Score = null
// console.log(typeof Score)
// console.log(Score);
// let chnage = Number(Score)
// console.log(typeof chnage)
// console.log(chnage)


// let Undefine = undefined
// console.log(typeof Undefine)
// console.log(Undefine)
// let CHANGE = String(Undefine)
// console.log(typeof CHANGE)
// console.log(CHANGE)

// let str = "abcde"
// console.log(typeof str);
// console.log(str)
// let Change1 = Number(str);
// console.log(typeof Change1)
// console.log(Change1)


// =====use tricky method to convert  ===
// do not use these conversion
// let bool = true
// console.log(+true)// it convert true into 1
// console.log(+false)//it convert false into 0
// console.log(+"")// it convert empty string into 0






// ******************************** OPERATION IN JS ***********************

// let value = 3
// let NegValue = -value // it assign negativeValue of value =3
// console.log(-NegValue)  // here i again do negative  (3)

// console.log(2+2);
// console.log(3-4);
// console.log(2*2);
// console.log(3**2);  //it used for power 
// console.log(4/2);
// console.log(2%3);



// ************** Comparsio in js**************************************************

//  by comparing the different value in js 

// console.log(2>1) //true
// console.log(2<1) //false
// console.log(2==1) //false
// console.log(2!=1) //true

// console.log("2">1);
// console.log("02">1);   
//operators (<,>,<=,>=) => convert Null value to a number but == special rule that skips the conversion 

//====== comparision of null with 0 value======
// console.log(null==0)  // it skips the consversion (false) 
// console.log(+null==0)//true ==> here null is converted to a number
// console.log(null>0);//false
// console.log(null>=0);//true
// console.log(null<=0);//true

// == undefinef with null and 0 number==========
// console.log(undefined==null)//true
// console.log(undefined>null);//false
// console.log(undefined>0)//false
// console.log(undefined>=0);//false
// console.log(undefined<=0)//false
// console.log(undefined==0);//false


// ======= comparision with ===(triple equal)=============
/* it checks the datatype then it compares the value */

//  console.log(1===1) //true
//  console.log("2"===2)//false
//  console.log("2"==="1")//false
//  console.log("2"===1);//false
 

// ================== String===============
//  const a = " navtesh"
//  console.log(a.charAt(3));

