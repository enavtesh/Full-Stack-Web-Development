
function repeat(){
// console.log("H");
// console.log("E");
// console.log("L");
// console.log("L");
// console.log("O");
}
for (let i = 1; i <= 5; i++) {
  repeat();
}

// --------------------or-----------------------//

function again(time){
    for(i=1 ; i<=time ; i++){
        // console.log("Hello World")
    }
}
again(5);


// Without Retrun statement :- 
function multiply(x, y) {
  console.log(x * y);
  //return x*y;  // it will return the value of x*y but it will not print the value of x*y
}
let  result = multiply(4,5);
console.log("Result" , result)   // Output 20 , undefined

let double = result*2;
console.log(double); // Output : Nan(not a number)





// With return statement :-

function multiplied(x, y) {
  console.log("Namste bhai log"); 
return x*y ;

//NOTED:  after return statement no code is going to be executed

console.log("hello my self navtesh");
 }

let  Result = multiplied(4,5);
console.log("Result" , Result); 
 let Double = Result*2;
 console.log(Double);


//  Using Backtags :-

function loginUserMessage(username){
    if (!username) {
// if(username === undefined){
    console.log("pls enter your name");
    return 
}
    return `${username} is LoggedIn`
}

// Cases

console.log(loginUserMessage("Navtesh"));
console.log(loginUserMessage(""));
// console.log(loginUserMessage());

//========= how fucntion return value and how we can use rest operator in function when we pass an argument========= 
function carPrice (num1){
return num1;
}

console.log(carPrice(100,200)); // it only prints 100 value
console.log(typeof(carPrice)) ; // function 

// it will uses the rest operator 
function car (...num2){
    return num2;
}
console.log(car(100,200,300)); // [100,200,300]
console.log(typeof(car));

// ==========================

function car1 (val1,val2,...num){
    return num;
}
console.log(car1(100,200,300,4000,30000,334343)); // [300,4000,30000,334343]
console.log(typeof(car1));
