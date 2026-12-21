
//=============  accessing the array element using for-each loop===========
/*
=> In JavaScript, the forEach() method is used to execute a function once for every element in an array.
=> forEach() is an array method that calls a callback function for each value.

Array = [10,20,30,40]
10 -> callback recieve (index 0)
20 -> callback recieve (index 1)....

1. Finds the first element: 10.
2. Calls your function with 10 as the argument.
3. Finds the next element: 20.
4. Calls your function with 20.
5. Continues until all array elements have been processed.
You don't need to manually increment an index. JavaScript handles that internally.

6. Difference between for...of and forEach()=>  

Both print the array values, but they work differently:
- for...of is a loop that retrieves each value.
- forEach() is an array method that calls a callback function for each value.

Noted=> 
One important difference: you cannot use break directly inside a forEach() callback to stop the iteration.
 Use for...of if you need to stop early with break.
*/

const arr = [10, 20, 30, 40]

//does not give the name of an function it is not the correct method.
// // coding.forEach(function name() {}) 

// ==access the value===
arr.forEach(function (value) {
    // console.log(value);
})

// ==== acces index and values====
arr.forEach(function (value, index, array) {
    // console.log(value ,index ,arr);

})

// =========== acces using arrow function ========

// you will commonly see forEach() written this way in modern JavaScript:

arr.forEach(element => {
    // console.log(element);

});

// ====by creating function=====
function printMe(item) {
    // console.log(item);
}

arr.forEach(printMe);

// ========================================== object inseide array ======================

const array = [
    {
        language: "python",
        languageFile: "py"
    },
    {
        language: "java",
        languageFile: "java"
    },
    {
        language: "javascript",
        languageFile: "js"
    }

]

array.forEach( (item) => {
    console.log(item.language);
    console.log(item.languageFile);
    
    
});


