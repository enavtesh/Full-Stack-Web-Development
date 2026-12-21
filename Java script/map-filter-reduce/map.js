// ================================================ Map ===================================
/*
// Map => it is an object to print unique value  in same given order 
 
*/
const map = new Map()
map.set('IN','India')
map.set('FR','France')
map.set('USA' , 'United State Of America')
map.set('IN','India')

console.log(map);

// ======= adding a  number in an array =====

const Arr = [1,2,3,4,5,6]

// noted => when you open an scope you have to write return statement to end the scope or return value
const newNum = Arr.map( (item)=> item+10 ) // it is similar work as an callBack function 
// console.log(newNum)



// =================== chaining in map and filer ===========

const New = Arr
               .map( (num) => num+25)
               .map( (num) => num+1 )
               .filter((num) => num>=30);
               
               console.log(New)