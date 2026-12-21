//===================== How promises Works =====================
//  promise take network handling , doing file Handling , etc 

const PromiseOne = new Promise(function(resolve , reject){
    // async task 
    // DB calls , CryptoGraphy , Metwork 
    setTimeout(function(){
        console.log('Async task was Completed');
        resolve();
    },1000) 
})

// consuming the pomises =>

    PromiseOne.then(function(){
        console.log('Promise Consumed');
    })

//==================== better way to write the above code is =========================
// without using any extra varibale 

new Promise(function(resolve , reject){
    setTimeout(function(){
        console.log('Async task 2');
        resolve();
    },1000) 
}).then(function(){
    console.log('Promise 2 Consumed');
})

// =============== if we pass any value in resolve() then how we can access it in then() method ========

// we can pass any "objecct" , "function", "array" , "string" , "number" in resolve()
//  and we can access it in then() method

new Promise(function(resolve,reject){
    setTimeout(function(){
        resolve({userName : 'John' , userId : 1})
    },1000)
})
.then(function(user){
    console.log(user);
})

// =================== how resolve and rejection work using then() and catch() method ==============

new Promise(function(resolve , rejection){
    setTimeout(function(){
        let error = false;
        if(!error){
            resolve({userName : 'John' , userId : 1})
        }
        else{
            rejection('ERROR : Something went wrong')
        }
    },1000)
})
.then((user) => {
    console.log(user);
    return user.userName // here we can not directly access the username we have to create anoth then
})
.then((username) => {
    console.log(username);
})
.catch(function(error) {
    console.log(error )
})
.finally(function(){
    console.log("The promise is either resolve or reject");
})

// ================== handlinhg Promises using Async and await =========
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
//  these async only work when no error is occur in th system or when error is false 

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


async function getAllUsers(){
    fetch('https://jsonplaceholder.typicode.com/users')
}
