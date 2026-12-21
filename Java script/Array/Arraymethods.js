// ---------------------- ARRAY METHODS IN JAVASCRIPT ---------------------- //
/*
1. Mutating vs non-mutating array methods
This is the most important concept.
- Mutating method: Changes the original array.
- Non-mutating method: Does not change the original array; it returns a result, often a new array.

Mutating method	    Non-mutating alternative    	            What it does

pop()	              slice(0, -1)                    	Remove the last element in the result
push()	                concat()                        Add elements in the result
shift()	                slice(1)                       	Exclude the first element
reverse()	          toReversed()                	    Reverse the order
sort()	               toSorted()                      	Sort the result
splice()	            toSpliced()	                    Add/remove elements in the result
unshift()	          toSpliced(0, 0, ...)        	   Add elements at the beginning
*/

// toString() method:
// Array ke elements ko comma-separated string mein convert karta hai.
const arr3 = [1, 2, 3, 4, 5];
console.log(arr3.toString()); // "1,2,3,4,5"


// push() method:
// Array ke end mein naya element add karta hai.
const arr4 = [1, 2, 3, 4, 5];
arr4.push(6);
console.log(arr4); // [1, 2, 3, 4, 5, 6]


// push() with another array:
// arr1.push(arr2) poore arr2 ko ek single nested element banata hai.
const pushArr1 = [1, 2, 3];
const pushArr2 = ["hello", "my", "name", "is"];

pushArr1.push(pushArr2);
console.log(pushArr1);
// [1, 2, 3, ["hello", "my", "name", "is"]]


// Spread operator ke saath har element individually add hota hai.
const pushArr3 = [1, 2, 3];
const pushArr4 = ["hello", "my", "name", "is"];

pushArr3.push(...pushArr4);
console.log(pushArr3);
// [1, 2, 3, "hello", "my", "name", "is"]


// pop() method:
// Array ke last element ko remove karta hai.
const arr5 = [1, 2, 3, 4, 5];
arr5.pop();
console.log(arr5); // [1, 2, 3, 4]


// unshift() method:
// Array ke starting mein element add karta hai.
const arr6 = [1, 2, 3, 4, 5];
arr6.unshift(10);
console.log(arr6); // [10, 1, 2, 3, 4, 5]


// shift() method:
// Array ke first element ko remove karta hai.
const arr7 = [1, 2, 3, 4, 5];
arr7.shift();
console.log(arr7); // [2, 3, 4, 5]

// reverse() method 
const ARR7 = [1,2,4,5,6];
ARR7.reverse();
console.log(ARR7); // [6, 5, 4, 2, 1]

//  toreverse()
const reversing = ARR7.toReversed();
console.log(ARR7); // [6, 5, 4, 2, 1]
console.log(reversing);// [1, 2, 4, 5, 6] (original array remains unchanged)
// ---------------------- SEARCHING IN ARRAYS ---------------------- //

/*
indexOf(value)     -> First occurrence ka index return karta hai.
lastIndexOf(value) -> Last occurrence ka index return karta hai.
includes(value)    -> Element present hai to true, otherwise false.
*/

const arr8 = [1, 2, 3, 4, 5, 6];

console.log(arr8.indexOf(4));      // 3
console.log(arr8.lastIndexOf(7));  // -1 (element nahi mila)
console.log(arr8.includes(9));     // false


// ---------------------- JOIN METHOD ---------------------- //

// join() array ke elements ko string mein convert karta hai.
// Elements ke beech separator lagata hai. Default separator comma hai.

const arr9 = [1, 2, 3, 4, 5, 6];

console.log(arr9.join());            // "1,2,3,4,5,6"
console.log(arr9.join("-"));         // "1-2-3-4-5-6"
console.log(typeof arr9.join("-"));  // "string"


// ---------------------- ARRAY LENGTH PROPERTY ---------------------- //

// length ek property hai, method nahi.
// arr[arr.length] par value assign karne se end mein element add hota hai.

const newarr = [1, 2, 3, 4, 5];

newarr[newarr.length] = 7;
console.log(newarr); // [1, 2, 3, 4, 5, 7]


// ---------------------- EXTRACTING AND CHANGING ARRAYS ---------------------- //

// slice(start, end):
// Naya array return karta hai.
// Original array ko modify nahi karta.
// End index include nahi hota.

const myarr = [0, 1, 2, 3, 4, 5];

console.log("A:", myarr);

const myn1 = myarr.slice(1, 4);
console.log("slice result:", myn1); // [1, 2, 3]

console.log("B:", myarr); // [0, 1, 2, 3, 4, 5]


// splice(start, deleteCount, items...):
// Original array ko modify karta hai.
// Starting index se deleteCount elements remove karta hai.

const spliceArr = [0, 1, 2, 3, 4, 5];

const myn2 = spliceArr.splice(1, 4);

console.log("C:", spliceArr);       // [0, 5]
console.log("Removed elements:", myn2); // [1, 2, 3, 4]


// ---------------------- ADDING / COMBINING ARRAYS ---------------------- //


// concat() method:
// Do arrays ko combine karke naya array return karta hai.
// Original arrays ko modify nahi karta.

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

console.log(arr1.concat(arr2)); // [1, 2, 3, 4, 5, 6]


// Spread operator:
// Do ya zyada arrays ke elements ko ek naye array mein combine karta hai.

const Marvel = ["thor", "ironman", "spiderman"];
const dc = ["batman", "superman", "flash"];
const FavHeroes = ["catman" , "dogman"];

const newHeroes = [...Marvel, ...dc,...FavHeroes];

console.log(newHeroes);
// ["thor", "ironman", "spiderman", "batman", "superman", "flash"]


// ---------------------- NESTED ARRAYS AND FLAT() ---------------------- //

// Yeh nested array hai, array inside object nahi.

const section = [ 1, 2, 3, 4, 5, ["navtesh", "rathod", ["jaipur", ["Rajasthan"]]]];

// flat(Infinity) saare nested levels ko ek level par le aata hai.
const newSection = section.flat(Infinity);

console.log(newSection);
// [1, 2, 3, 4, 5, "navtesh", "rathod", "jaipur", "Rajasthan"]


// ---------------------- CHECKING AN ARRAY ---------------------- //

// Array.isArray() check karta hai ki value array hai ya nahi.

console.log(Array.isArray(newSection)); // true
console.log(Array.isArray("navtesh")); //false

// ---------------------- ARRAY.FROM() METHOD ---------------------- //

// String ko characters ke array mein convert karta hai.

console.log(Array.from("navtesh"));
// ["n", "a", "v", "t", "e", "s", "h"]

console.log(Array.from({name : "navtesh"})) // {} gives empty array

// ----------------------- Array.of() Mehtod------------------------//
const score1 = 10;
const score2 = 30 ;
const score3 = 40 ;
const score4 = 50;

console.log(Array.of(score1,score2,score3,score4)); // it will create an array using these mathod 


// ---------------------- TRANSFORMATION METHODS ---------------------- //


// 1) map():
// Har element par operation karke naya array return karta hai.

const nums = [1, 2, 3];

const double = nums.map(x => x * 2);

console.log(double); // [2, 4, 6]


// 2) filter():
// Condition satisfy karne wale elements ka naya array return karta hai.

const condition = nums.filter(x => x % 2 === 0);

console.log(condition); // [2]


// 3) reduce():
// Array ke elements ko combine karke ek final value banata hai.
// Example: sum, product, etc.

const sum = nums.reduce((acc, value) => acc + value, 0);

console.log(sum); // 6


// 4) find():
// Condition satisfy karne wala pehla element return karta hai.
// Agar koi element nahi milta, to undefined return hota hai.

const found = nums.find(x => x > 1);

console.log(found); // 2


// 5) sort():
// Original array ko modify karta hai.
// Numbers ke liye comparator function use karna chahiye.

const unsorted = [5, 2, 10, 1];

// Spread operator original array ki copy banata hai.
const sorted = [...unsorted].sort((a, b) => a - b);   // Ascending
const sorted1 = [...unsorted].sort((a, b) => b - a);  // Descending

console.log(sorted);   // [1, 2, 5, 10]
console.log(sorted1);  // [10, 5, 2, 1]
console.log(unsorted); // [5, 2, 10, 1]


/*
Comparator function ka basic idea:

(a, b) => a - b

Negative result -> a ko b se pehle rakho.
Positive result -> b ko a se pehle rakho.
Zero -> dono values ko equal order maana jata hai.

Ascending order:
[1, 2, 5, 10]

Descending order:
[10, 5, 2, 1]
*/


// ---------------------- END OF ARRAY METHODS ---------------------- //