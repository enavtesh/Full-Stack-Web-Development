// it is used to acces the value of an obejct using for in loop 

const Myobj = {
    Js : "javascript",
    ruby : "ruby",
    py: "Python",
    panda :"Pandas"
}

for (const key in Myobj) {
   console.log(`${key} => ${Myobj[key]}`);
   
}


// =========== accessing the array using for-in loop===========

const Programming = ["js" , "cpp" , "pandas" ,"ruby" , "linux"] 

// the key value of an array is 0,1,2,3,4.......

for (const key in Programming) { 
    console.log(`${key} => ${Programming[key]}`);
    
}