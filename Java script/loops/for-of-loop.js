/*
 how does "for of" loops work in js => 
 In JavaScript, the for...of loop is used to iterate over the values of an iterable,  
 such as an array, string, map, or set.
 */

 let number = [1,2,3,4,5];

 for (const num of number) {
    console.log(num);  
 }

 const greetings = "hello       world"
const result = greetings.trim().replace(/\s+/g, " ");
 for (const greet of greetings) {
    console.log(`the value of greeting is  ${greet}`);
    
 }

//================ for of loop on (Map) =====================================
 const map = new Map()
//  Noted := map is not iterable
map.set('IN','India')
map.set('FR','France')
map.set('USA' , 'United State Of America')
map.set('IN','India')

console.log(map);

// for (const key of map) {
//     console.log(key);       // it will print an array 
// }

for (const [key ,value] of map) {
    console.log(key ,"=>" ,value )
    
}
// ========================================== for of Loop (Object)=====================

// we have to use for-of loop to accesing key and values
// values => Object.Values(Object name)
// keys => Object.Keys(Object name)

const Myobj = {
    name : "navtesh",
    Class: "2nd",
    subject : "maths"
}

for (const values of Object.values(Myobj)) {
    console.log( values  );  // here we only access it values in array format
}
console.log("\n")
for (const keys of Object.keys(Myobj)) {
    console.log(keys);
    
}
console.log("\n")
// accessing both keys amd values using => Object.entries(Object Name)

for (const [keys,values] of Object.entries(Myobj)) {
    console.log(`${keys},"=>",${values}`);    
}

