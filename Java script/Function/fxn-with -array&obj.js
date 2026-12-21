

//============== 1. what happen when we put function inside an Object  => method======================
 
// see : -> see method file in an object folder
// EX:-
// Situation B: A method uses its own object's data through this
const user1 = {
    name: "Navtesh",

    greet() {
       // console.log("Hello", this.name);
    }
};

user1.greet();

// ============= 2. How does a function use an object?=============

// This is the part that often causes confusion. There are two common situations.

//=========== situation A :-==========

/*  A function recieves an object as an argument. In this case, 
the function can access the properties of the object using dot notation or bracket notation.
*/
// Object created => Object passess to a function => function access it properties  
const user = {
    name : "john",
    age : "21",
}

function showDetails(person){
    // console.log("name of student", person.name );
    // console.log("age of that person" , person.age);
}

showDetails(user);

// ======== 3. here we can directly passes the object at the time of function call ========

function details(student){
    console.log("name of student", student.name);
    console.log("in which standard he is",student.standard);
}

details({
    name : "kavita",
    standard : "8th",
})


// =========================== 4. function uses an array ==============================

const array = [100,200,300,400];

function showmarks(marks){
    console.log("marks of an student1",marks[0],"marks of student2 is",marks[1])
}
showmarks(array);

// === 5.we can directly passes an array at the time of function call========

function mark(marks){
    console.log("marks of all student is", ...marks)
}

mark(
    [100,200,300,300,400]
)
console.log(typeof mark);