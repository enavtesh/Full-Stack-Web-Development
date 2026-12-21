// ================================ Reduce =======================================
/*
reduce()=>  takes all the elements of an array and combines them into a single final value.

2. How does reduce() work internally?

There are two important parameters in the callback:

- acc (accumulator): stores the result calculated so far.
- curr (current value): the current array element being processed.
- (intializer) : The 0 at the end is the initial value of the accumulator.


//=============== syntax ========================

reduce(callbackFn)
reduce(callbackFn, initialValue)

*/

const arr = [10,20,30,40,50,60]
const intializer = 0
const Total = arr.reduce( function(acc,currValu) {
    console.log(` accu ${acc} , current Value ${currValu} `)
    return acc + currValu 
},intializer)

console.log(Total);


// ====== using arrow function ============

// it is the modernize method 

const total = arr.reduce( (accu,currValue) => accu+currValue ,0 )
console.log(total);

// ===================== calculate price using reduce method======

const Arr = [
    {
        coursename : "java",
        price : 2000
    },
    {
        coursename : "python",
        price : 5000
    },
    {
        coursename : "c++",
        price : 1000
    }
]

const TotalPrice = Arr.reduce( (accu,item , ) =>  accu+item.price ,0 );
console.log(TotalPrice);
