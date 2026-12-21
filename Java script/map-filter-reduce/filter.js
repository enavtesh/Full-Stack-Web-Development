// ========================== filter =========================

/*
1)
In JavaScript, filter() works similarly to a loop because it checks array elements one by one.
But its purpose is different from forEach() and for...of.
2)
The filter() method checks every element against a condition and returns a new array containing only
the elements that pass the condition.

3) ArrayName.filter((value) => {condition})

*/


// =========using filter============
const array = [10,20,30,40,50,60]

const result = array.filter( (num)=> {
    
    return num>20;
}
)
// console.log(result);

//====== we can directly use for loop ====

for(let i=0 ; i<array.length ; i++){
    if(array[i]>20){
        //console.log(array[i]);
    }
}
// ======================= working on example===============

const books = [
    {
        title: 'Book One',genre: 'Fiction',publish: 1981,edition: 2004
    },
    {
        title: 'Book Two',genre: 'Non-Fiction',publish: 1992,edition: 2008
    },
    {
        title: 'Book Three',genre: 'History', publish: 1999, edition: 2007
    },
    {
        title: 'Book Four', genre: 'Non-Fiction',  publish: 1989,edition: 2010
    },
    {
        title: 'Book Five', genre: 'Science',publish: 2009,  edition: 2014
    },
    {
        title: 'Book Six',genre: 'Fiction', publish: 1987, edition: 2010
    },
    {
        title: 'Book Seven',  genre: 'History', publish: 1986,edition: 1996       
    },
    {
        title: 'Book Eight', genre: 'Science',publish: 2011, edition: 2010
    }
];

let UserBooks = books.filter( (bk)=> bk.genre === 'History' && bk.publish === 1986 )
UserBooks = books.filter((bk)=> {return bk.publish>1991})
// console.log(UserBooks);


// ===== adding +10 in an array =====

// using for of loop
const Arr=[1,2,3,4,5,6,7]

i=0 

for (const value of Arr) {
    Arr[i] = value+10;
    i++;
}
// console.log(Arr)

// ===using forEach loop=====
j=0
Arr.forEach( (item) => {
   Arr[j] = item +10
   j++;  
});
// console.log(Arr);

/*
 Noted:-
  you can use filter() with the same array, but remember that filter() is used to select elements, 
  not to modify every element like map().
  => The filter() method expects a condition that evaluates to true or false.
 */
const Result = Arr.filter((num)=> {
    return num +10;
})
console.log(Result) // it return the same array without aadding any value 