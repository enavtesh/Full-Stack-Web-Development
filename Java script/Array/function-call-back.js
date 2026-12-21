/*
3. What are iterative methods?
Iterative methods are array methods that process array elements one by one, usually using a callback function.

Common iterative methods include:
- forEach()
- map()
- filter()
- find()
- findIndex()
- some()
- every()
- flatMap()
Let's understand how they work.
What is a callback function?
A callback is a function passed to another function so that it can be called when needed.
 
How do iterative methods differ?
They use the callback's return value differently.

Method	    Purpose	                                        Result

forEach()	Perform an action for each element	Returns     undefined
map()	    Transform every element	                        New array
filter()	Keep elements matching a condition	            New array
find()  	Find the first matching element	                Element or Undefined
some()  	Check if at least one element matches	        Boolean
every() 	Check if all elements match	                    Boolean




*/

// using for each loop  
// noted :- we can modify an array but during iteration we can't modify it 

const fruits = ["Apple", "Mango", "Banana"];

fruits.forEach((element, index, array) => {
  console.log(element, index);
});

// uses map , filter  :- Notice that map() and filter() return new arrays without changing the original array.
const numbers = [1,2,3,4,5];

const double = numbers.map(n=>n*2);
const even = numbers.filter(n=>n%2===0);

console.log(double , even);

/*
// 4. What does early stopping mean?

// Some iterative methods stop as soon as they know the answer.

some() checks whether at least one element is odd.


*/

const number = [2, 4, 6, 7, 8];

const result = number.some(n => n % 2 !== 0);

console.log(result); // true
/*
It checks 2, 4, 6, then finds 7. It can stop there because it already knows the answer is true. It doesn't need to check 8.

Similarly:
- find() stops when it finds the first matching element.
- every() stops when an element fails the condition.
- findIndex() stops when it finds the first match.
By contrast, map() normally processes every existing element.
*/