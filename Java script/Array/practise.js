
const arr = [1,2,3,4,5,6,7]
console.log(arr);
console.log(arr[2]);

// creating an array using constructor new keyword 

const Arr = new Array(1,2,3,4,5)
console.log(Arr)

//  if created an array inside array  then we can use flat method  to conatinate all the array in one array
const newArray = [1,2,3,4,5,["rahul" , "Navtesh" , " dhaka",["hello" , " my" , "name"]],[1,2,3,4,5,[455]] ];
const flat = newArray.flat(Infinity);
console.log(flat);
