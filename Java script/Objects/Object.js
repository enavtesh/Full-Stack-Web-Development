// Making Object using Object Literals :
 
const JsUser = {
    name : "navtesh",
    age : 21,
    state : "Rajsthan"

}   ;
console.log(JsUser.name);


//  how to Access an Object :

/*

1) ObjectName.PropertiesName
  eg : JsUSerr.name

2) ObjectName['propertyName with its datatype']
   eg1) : JsUSer['State']
    
   eg2) Creating an object 
*/


   const User = {
   "fullName" : "Navtesh Rathod",
   "age" : 21,
   state : "Rajasthan"};

    //console.log(User.fullName);  //Error is detected here bcz fullName property is in string and the string is not define in these output 
    console.log(User["age"]);
 console.log(User["fullName"]);



//  For Symbol datatype we can access it using only 2nd Method :
 const mysym = Symbol("key1");

 const User1 = {
    [mysym] : "keyValue 1",
    age : 21 ,
    State : "Rajasthan "

 };

console.log(User1[mysym]);

// How to Add, Update and Delete the Properties of an Object :

// 1) Adding the properties of an object :
User1.city = "Jaipur";
console.log(User);
// 2) Updating the properties of an object :
User1.State = "Jaipur";
console.log(User1);b

// 3) Deleting the properties of an object :
delete User1.age;
console.log(User1);


 
//  How to Lock the Values of an Objet : 
// 1) using Object.freeze() method : it will lock the object and we can't change the values of an object

Object.freeze(User1);
 User1.State = "Uttar Pradesh";
console.log(User1);



// Object Inside Object :
const regularUser = {
   Email: "navteshrtahod..@...",
    fullName :{
            userFullName : {
               firstName : "Navtesh",
               lastName : "rathod"
            }
    }
};
console.log(regularUser.fullName.userFullName.firstName);





// ------------------Combining two Objects-------------//
const obj1 = { 1:'a' , 2:'b' };
const obj2 = {3:'a', 4:'b'};
const obj4 = {5:'a',6:'b'};

 const obj3 = Object.assign({}, obj1 , obj2);
 console.log(obj3);
// ---------------------using Spred Operator----------//
const obj5 = {...obj1,...obj2,...obj4}
console.log(obj5); 






// Makting Object Using Singleton Pattern :

const tinderUser = new Object ();

tinderUser.name = "Medhavi";
tinderUser.age = "20";
tinderUser.isLoggedIn = "True" ;

console.log(tinderUser);






// Object iside array hot access it //

const User1 = [
{
   id : 1 ,
   email : "navtesh@....."
},

{
   id : 2 ,
   email : "navtesh@....."
},

{
   id : 3 ,
   email : "navtesh@....."
},

{
   id : 4 ,
   email : "navtesh@....."
},
]
User1[1].email

console.log(tinderUser);

console.log(Object.keys(tinderUser)); // always give keys in the form of array 
console.log(Object.values(tinderUser)); // always give values in the form of array 
console.log(Object.entries(tinderUser)); // give array inside array 

console.log(tinderUser.hasOwnProperty('isLoggedIn') ); // it assure the tinderUser having isloggeg in property or not 









const obj = {
   name : "navtesh",
   rollNo : "23EGJCS141",
   section : C,
   btach : "2023"
};

console.log(obj);

function add(a,b){
   return a+b;

}
console.log(add(4,5));

//  there are 