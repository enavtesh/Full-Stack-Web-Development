/* Object Destructuring ka matlab hota hai — ek object ke andar se values nikalna (extract karna)
ur unhe alag variables me store karna, simple aur short way me.
*/ 

//-------------------- Basic Syntax :---------------------//

// const{property1 , property2} = ObjectName;

// console.log(property1);
// console.log(property2);

const user = {
  name: "Navtesh",
  age: 21,
  state: "Rajasthan",
  isLoggedIn : "true"
};

// Destructuring

// Rename karna (Variable name change karna):-------
// Agar tum chaho toh variable ka naam bhi change kar sakte ho:
// Default Value dena :------------
// Agar object me koi property nahi hai, toh tum default value de sakte ho:

const { name, age , isLoggedIn : login  , city = "kota"} = user;

console.log(name); 
console.log(age);
console.log(login);
console.log(city);

