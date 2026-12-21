//  Methods in Object : Method bsically function hota h jo object/Class ke andar hota h 

//------------Tips to Remember about Methods :------------------//
// Har method = Object ka function 
// Yeah Object ke data ko read or modify krta h 
// Call krne ke liye ObjectName.MethodName() use krte h

// =============== how can we make methods===========
// Method 1: Define the method inside the object
const obj1 = {
    name: "Navtesh",

    greeting() {
        console.log(this.name);
    }
};
// Method 2: Assign the method after creating the object
const obj2 = {
    name: "Navtesh"
};

obj2.greeting = function() {
    console.log(this.name);
};


//--------------------- 3 Types to  Write to Methodsan function insdie an object---------------------//

// 1. Method shorthand (ES6)
// This is the shortest and commonly preferred syntax.
const obj = {
    name: "Navtesh",

    greeting() {
       // console.log(`Hello, my name is ${this.name}`);
    }
};

obj.greeting();

// 2. Function expression
// You define a function as the value of an object property.
const Obj = {
    name: "Navtesh",

    greeting: function() {
       // console.log(`Hello, my name is ${this.name}`);
    }
};

Obj.greeting();

// 3) 3. Arrow function

// You can also assign an arrow function to an object property.
const OBJ = {
    name: "Navtesh",

    /*
 Arrow functions do not create their own this. They inherit it from the surrounding scope,
  so it does not automatically refer to user.
    */
    greeting: () => {
        //console.log(`Hello, my name is ${this.name}`); // undefined
    }
};

OBJ.greeting();


//=================== using all the type of method in same object ===============
const Name = {
    name : "navin",

    greet(){
        console.log(`the name of student is ${this.name}`);
    },
    greet1 : function(){
        console.log(`these is name of student ${this.name}`);
    },
     function :() =>{
        console.log(`name of student is ${this.name}`);
    }
}


// ===== building a student management application=============

const student = {
    name: "Navtesh",
    marks: [80, 90, 85],

    showName(username) {
        console.log(`Hello, my name is ${username}`);
    },

    showMarks() {
        this.marks.forEach((mark) => {
            console.log(`${this.name} scored ${mark}`);
        });
    }
};

student.showName("Navtesh");
student.showMarks();