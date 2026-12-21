const OBJ = {
    name : "hello",
    "full name" : "nr",
    class : "7th",
    marks : ["20" , "30" , "40" , "50"],
    email : "nr@gmail.com",
    isLoggedin : ["true" , "false"]
}

// accessing methods to access the object 

// console.log(OBJt.name)
// console.log(OBJ.marks);
// console.log(OBJ.isLoggedin);
// console.log(OBJ["full name"]); //if we want to acces the string type object element ,we have to use these method

// ======= fixing object value and change object element values

// == change value prsent in object==
// OBJ.name = "my";

// fixing object value using "freeze"
// Object.freeze(OBJ)
// OBJ.name = "hello"
// console.log(OBJ);


// ====if we want to acces the key of symbol element prsent in object
const mysym = Symbol("key1");

const obj = {
   // // mysym : "key1",
    [mysym] : "key1", // here we acccesing the key using these syntax
    Name : "hi",
    class : "8th",
    subject : "css"
}

// // console.log(typeof obj.mysym); //it gave my type as a string but it's type is symbol
// console.log(obj[mysym]);
// console.log(typeof obj[mysym]) // type stiil is symbol but when we print obj it shows symbol value
// console.log(obj); // printing obj shows symbol value and other values acces


// =======================use of function==============

//+++++++ outside  the object +++++++++

//====1st METHOD (object Method call) ==
obj.greeting = function(){
    // console.log("hello my name is avinash"); 
    // console.log(`hello my name is ${obj.Name}`);// if we want to access an value we have to use the backtags ` ` 
    //  //You access the property of the object associated with the current this value.
    // console.log(`hello my name is ${this.Name}`) ;
    // console.log(`hello my name is ${OBJ.name}`)  // accessing other object element
}

// gives undefine value do not use it like this because it will not print the value of the function 
// // console.log(obj.greeting()) 

// noted here :-
// this refers to obj for this regular method call.
obj.greeting(); // it print all the values prsent in an object


// ===2nd METHOD (Standalone function cal)===
// notes we can't use this value here
//  Argument is obj, but this is determined separately.

function greet(obj){

// console.log(`my name is ${obj.Name}`);
// console.log(`my class is ${obj.class}`);
// console.log(`my subject is ${obj.subject}`)
// console.log(`my name is ,${this.name}`) // gives undefine 

}
greet(obj); // it print all the values prsent in an object

// ++++++++++++++ Inside the object +++++++++++++++

const obj1 = {
    name : "avinash",
    class : "9th",

    greet(){
        console.log(`my name is ${this.name}`);
        console.log(`my class is ${this.class}`);
    }
}
obj1.greet(); // it print all the values prsent in an object

// function uses indside function 
const Obj1 = {
    name : "navtesh",
    class : "8th",

    greet(){
        return "hello" ;
},
   welcome(){
    console.log(`${this.greet()} ,${this.name}`); // to call another function use => this.greet()
   } 

}
Obj1.welcome()
// +++++++++++++++++++++++ how can we further declare the objects in Js +++++++++

const obj2 = new Object()// this is the another way to declare the object in js

const obj3 = {}; //or new object(null) // this is the another way to declare the object in js

obj3.name = "avoi";

// +++++++++++ nested object ++++++++++++++++
// object inside object

const obj4 = {
    name : "nav",
    fullname : {
        firstname:{
            first : "ary",
            lastname:{
                last : "rathod",
            }
        }
    }
}

// console.log(obj4.fullname.firstname.lastname.last);


// ++++++++++++++++++++++ adding two or more object ++++++++++++++



const User ={
    name : "navth",
    rollNo : "23",
}
const User1 ={
    city : "raipur",
    class : "8th",
    subject : "maths"
}
// ====================== using object.assign =============

// console.log(Object.assign({},User ,User1));

const similar = Object.assign({},User,User1);
// console.log(similar);


//===================== using spread operator =================

// console.log({...User , ...User1});


// ===============if the property is same then===============
const User2 ={
    city : "mansarrovar",
    class : "4th",
    age : "12",
}
const User3 = {
    city : "udaipur",
    class : "5th",
    batch : "morning"
}
//if the property is same in all object then it will last object (User1) call then start print from User3 then User2
// console.log({...User3,...User2,...User1}); 

// ======= showing keys and values of an object=========
// shows is an array format
// console.log(Object.keys(User3)); 
// console.log(Object.values(User3));
// console.log(Object.entries(User3)); // shows array inside array
// console.log(User3.hasOwnProperty("city")) // O/p => true , it used to check object having property or not 

//++++++++++++++++++++++++++ object inside an array ++++++++++++++++++
const Array = [
    {
        id : "123",
        name : "nav"
    },{
        id2 : "234",
        email : "nav@3434",
    },{
        id3 : "34123",
        email : "312414",
    }
]
//===== 1st method using Dot notation=====

// console.log(Array[0].id,Array[0].name);

//===== 2nd method using Braces notation===

// console.log(Array[1]["id2"],Array[1]["email"])

//===== 3rd Method using Destructing=====

const { id , name } = Array[0];
// console.log(id , name);

// ============What if you want to access all objects ?==============

//===Using for each loop====
Array.forEach((item) => {
    console.log(item);
   
});
Array.forEach((item) => {
    
    console.log(item.name);// shows undefined for 2nd and 3rd index does not have name property
});



// +++++++++++++++++++++ Object Destructuring ++++++++++++++

// if you wnat to rename , chnages, restrcture , calling directly through object keys

const client = {
    Name : "nav",
    Class : "8th",
}
// destructor => here we also change the name of the class 

const {Name , Class : standard } = client
console.log(Name);
console.log(standard)

// these is the concept comes in react application we  have to written props again and again so we use destructor

const navbar = ({Company}) => {

}
navbar(company="hello")
console.log(navbar);

// +++++++++++++++++++++++++++++++++++ API ++++++++++++++++++++++++++++

/* An API (Application Programming Interface) is a way for two softwareapplications to communicate 
with each other and exchange data or services.


3. What does an API request look like?
A weather API might return data like this:

// === Noted ========
1) API is present in json format .
2) both keys and values are prsent in the string
3)JSON is not an API itself. It is a data format that APIs commonly use to exchange information.

// these is how json file look like but we can't create like these we have to fetch the data 
// {
//     "NAME": "navtesh",
//     "Price": "free",
//     "Course": "JavaScript"
// }

but here , we have to convert these json format file into object then we fetch the value 
 */

 