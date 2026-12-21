/*  for given with the prices of 5 items [250 , 645 , 300 , 900 , 50 ] All items has be an offer of 
10% discount change the array to store final price after applying offer */

let prices = [250 , 645 , 300 , 900 , 50];
 
let i , discountedPrice =  [] ;
for(i=[0] ; i<prices.length ; i++){
    discountedPrice .push(prices[i]-(prices[i]*10/100));
 
}
console.log("Original prices are :",prices);
 console.log("Final prices after 10% discount applied is :", discountedPrice); 

// ------------------OR------------------//
//  using Map method 
// let prices = [250 , 645 , 300 , 900 , 50];
// let discountedPrice = prices.map((x) => x-x*10/100);
// console.log("original prices are : ",prices);
// console.log("Final prices after 10% discount applied is :", discountedPrice);



// Creating a new aray steps:
/*
1) Declare an array with some values           
EX : let oldarray = [........]

2) Declare an empty array to store the final prices:
EX : let newarray = [];

3) Loop,map , of method , filter method , spread ,  through the original array and apply the discount

4) Push the final prices to the new array
newarray.push(final price);

5) Print the original and final prices array

6) Summary of all methods to create a new array from existing array

Method---------------Description---------------------------------------------------Example
1. for loop-----Manual looping and adding to new array---------------for (let i=0; i<arr.length; i++){ newArr.push(arr[i]*2); }
2. for...of loop-------Simpler way to loop over values-------------------------for (let val of arr){ newArr.push(val*2); }
3. map()----------Returns new array after applying a function to each element--------let newArr = arr.map(x => x*2);
4. filter()--------Creates a new array with elements that pass a test----------------let newArr = arr.filter(x => x>25);
5. slice()--------Copies a portion of an array into a new array----------------------let newArr = arr.slice(1,4);
6. spread operator ([...])--------------Copies all elements into a new array---------let newArr = [...arr];
7. concat()--------Combines two arrays into a new one--------------------------------let newArr = arr1.concat(arr2);
8. Array.from()------Creates a new array from an iterable----------------------------let newArr = Array.from(arr);
9. Array.of()-------Creates a new array from a list of values-----------------------let newArr = Array.of(1,2,3);
*/