/*
 FUNCTION  -> Function JavaScript ka sabse important concept hai — ye basically ek 
reusable block of code hota hai jo koi particular task perform karta hai.

 -> Tum function ko ek baar likhte ho, aur kai baar use (call) kar sakte ho.


//--------------Fx'n Syntax-----------------//

function functionName(Parameters){

.... code ...

}
 result (Argument)  // resut refrences 

//-----------------Parameters & Arguments ---------------------//

1) Parameters : Parameters: Function ke definition me likhe hue variable
                (input placeholders).

2) Argument : Function ko call karte time diye gaye actual values.

function add(a,b){   // a, b → parameters

 console.log(a+b)
}
add(4,5);          // 5, 10 → arguments

// ----------------------Return Statement---------------------------//
-> Agar function koi value return karna chahta hai, toh return keyword use karte hain.
-> Return hone ke baad function ka execution ruk jaata hai.

Two Methods to using return statement :

METHOD 1)

function add(a,b){
let result = a+b
return result
}
 const result = add(5,3);
 console.log("Result" , result);


 METHOD 2) 

 function mutliply(a,b){
 
return a*b
 }
const result = mutliply(a*b);
console.log("Result" , result);

//--------------------Difference b/w Console.log() & Return Statement------------//

1) Without Return Statement:-

Code:-

 function multiply(x, y) {
  console.log(x * y);
}

multiply(4, 5); // Output: 20


// lets tried to modify these value :

let  result = add(4,5);
console.log("Result" , result)   // Output 20 , undefined

let double = result*2;
console.log(double);  // 


Noted:
__________________________________________________________________________
-> Ye function sirf output print karega,                                 |
-> lekin value ko return nahi karega.                                    |
-> Using console.log() bas yeah "screen par value show karge"            |
yeah cosnole m dikha dega , par us value ko "STORE NHI KREGA"            |
-> hum is value ko baad m use nhi le skte aur change bhi nhi kr skte h   |
_________________________________________________________________________|


2) With Return Statement :-

function multiply(x, y) {
console.log("hello world");   // yeah code tuh run ho jayega 
return x*y ;
console.log("hello my self navtesh"); // yeah code run "NHI" Hoga kyuki retrun k baad likha hua h
}

multiply(4, 5);

let  Result = multiply(4,5);  // Store the value in Result variable 
console.log("Result" , Result);  


let Double = Result*2;   // using Result Varibale we can "Modify" our Values 
console.log(Double);






*/

