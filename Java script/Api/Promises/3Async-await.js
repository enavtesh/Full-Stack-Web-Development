/* async and await are special keywords in JavaScript that make working with 
Promises easier and cleaner.
=> we can write the same asynchronous code in a more readable way.

=> Because whenever you use async before a function, JavaScript automatically wraps its returned value 
inside a Promise.
================================= => Noted : ========================================
 Q)  Important concept: Does await stop JavaScript?
 ANS =>   No!
=> await pauses only the execution of its surrounding async function, not the entire JavaScript program.

*/
// ====== Creating a promise  function that resolves after 2 seconds ======
new Promise(function(resolve , reject){
    setTimeout(function(){
        resolve("Promise resolved after 2 seconds");
    }, 2000);
});
// ==========================ASYNC============================
// async is a keyword that we write before a function.
// It makes the function return a Promise automatically.
async function hello() {
    return "Hello World";
}

console.log(hello());
// =========================AWAIT============================
// await means wait until the Promise settles and give me its result.
// We generally use await inside an async function.

 async function consumePromise (){
    const response = await Promise;
    console.log(response)
 }
consumePromise();
// ================== handlinhg Erro with try and catch in Async and await =========
/*Here:
- try contains the code that might fail.
- await waits for the Promise.
- If the Promise rejects, execution jumps to catch.
- catch handles the error.
*/
 const PromiseFive = new Promise (function(resolve , rejection){
    setTimeout(function(){
        let error = false;
        if(!error){
            resolve({username : 'js' , id : 1});
        }else{
            rejection('ERROR : Something went Wrong');
        }
    },1000)
 })
//  these async only work when no error is occur in the system or when error is false 

//  async function consumePromiseFive (){
//     const response = await PromiseFive
//     console.log(response)
//  }

//  so we have to use try and catch block if error occur it can handle easily 

async function ConsumePromiseFive () {
    try {
        const response = await PromiseFive
        console.log(response);
    } catch (error) {
        console.log("Error");

    }
}
ConsumePromiseFive();

//============================= 5. Real-world example: Fetch API==========================

// This is where you will actually use async/await in frontend development.
// Suppose you want to get user data from a server.

async function getAllUser(){
    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.log("Error");
    }
}

getAllUser();

//=================== using then and catch=======================
fetch('https://jsonplaceholder.typicode.com/users')
.then((response)=>{
    return response.json();
})
.then((data)=>{
    console.log(data);
})
.catch((error)=>{
    console.log("Error");
})