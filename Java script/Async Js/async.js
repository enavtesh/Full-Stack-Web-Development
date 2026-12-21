/*
All the Js code is run in synchronus manner and single threaded But in real world, we have to deal
 with asynchronous code.

 For example,
 when we make an API call,we don't know how long it will take to get the response. So, 
 we have to wait for the response before we can use it. This is where asynchronous code comes in.

1) Synchronous code => code is executed line by line, and each line of code waits for the previous line 
 to finish before executing. This can lead to blocking and delays in the execution of code.

2) Asynchronous code => code is executed in a non-blocking manner, allowing other code to run 
while waiting for a response. This can improve the performance and responsiveness of web applications.

3) Asynchronous code can be implemented using callbacks, promises, and async/await.

4) Asynchronous code is important for improving the performance and responsiveness of web applications
 
5)single threaded => JavaScript is single threaded, meaning it can only execute one task at a time.


//  ======= Execution context=====

 What is Execution Context in JavaScript?
Execution Context is an environment where JavaScript code is evaluated and executed.

In simple words:

Whenever JavaScript runs your code, it creates an environment in which it manages variables, 
functions and how the code executes. This environment is called an Execution Context.

Two Type of Execution Context in JavaScript:
1) Global Execution Context (GEC) => This is the default or base context where your code starts
to execute.

=> Whenever JavaScript code starts running, the Global Execution Context is created first.
=> It is created only once for a JavaScript program.
=> It creates the global object (window in browsers).
=> It sets the value of this to the global object in a normal browser script.


2) Function Execution Context (FEC) => Whenever a function is invoked, a new execution context is 
created for that function.
This context contains the function's arguments, local variables, and the value of 'this'.                                     

3) Eval Execution Context => 
- Created when JavaScript executes code using the eval() function.
- It is rarely used in modern JavaScript.


*/

/*
Blocking V/S Non-Blocking Code in JavaScript

Blocking Code => In blocking code, each operation must complete before the next one can start.
The Block code Block the Flow of Program. It is also known as synchronous code.

Non-Blocking Code => In non-blocking code, operations can be initiated and then continue to run 
in the background while other operations are executed. It is also known as asynchronous code.
*/