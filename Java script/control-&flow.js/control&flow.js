/*
=================================== Control & Flow Statement ======================================

In JavaScript, control flow statements decide which code runs,while flow of execution means the order 
in which the code runs.


2. What are control flow statements?
Control flow statements change the normal order in which code executes.

======= The main types are: =======

1. Conditional statements  :- Make decisions based on conditions.

if, else, else if, switch

2. Loops :- Repeat code multiple times.

for, while, do...while, for...of

3. Jump statements :- Change or exit the current flow.

break, continue, return

*/

// normaly Js execute code from top to bottom 
console.log("h");
console.log("e");
console.log("e");
console.log("l");
console.log("0");


// +++++++++++++++++++++++ conditioonal +++++++++++++

// ======== if , else , else if =====
const marks = 75;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 60) {
    console.log("Grade B");
} else {
    console.log("Grade C");
}

// ==== switch =========

const day = 2;

switch(day){
    case 1 : 
    console.log("monday");
    break;
    case 2 : 
    console.log("tuesday");
    break;
    case 3:
    console.log("wednesday");
    
    default :
    console.log("unknow day");

}