/*
3. How does Asynchronous JavaScript work?

To understand this, you need to know four important things:
1. Call Stack
2. Web APIs
3. Callback Queue (Task Queue)
4. Event Loop

1. Call Stack
Call Stack manages the execution of JavaScript functions.



2) Web API=> Web APIs browser ke dwara provide kiye gaye features hote hain
 jo JavaScript ko kuch extra tasks perform karne mein help karte hain.

Web APIs are features provided by the browser that allow JavaScript to perform tasks such as timers,
DOM manipulation, and network requests without blocking the main JavaScript execution.

. Web APIs ke examples => Kuch common Web APIs:

    Web                                 API	Work
setTimeout()	            Kuch time baad function execute karna
setInterval()       	    Fixed interval par function execute karna
DOM API	                    HTML elements ko access/change karna
Fetch API           	    Server se data fetch karna
Geolocation API	            User ki location access karna
Local Storage API	        Browser mein data store karna

3) Call Back Queue (Task Queue) => Callback Queue ek queue hoti hai jahan par Web APIs ke 
dwara complete hone wale tasks ke callbacks store hote hain. Jab Web API ka task complete ho jata hai,
 to uska callback function Callback Queue mein add ho jata hai. 

4) Event Loop => Event Loop ek process hai jo continuously check karta hai ki
 Call Stack empty hai ya nahi.

*/

// For example: of call stack working
function greet() {
    console.log("Hello");
}
greet();

// For example: of Web API working
console.log("Start");
setTimeout(function() {
    console.log("Hello");
}, 2000);

console.log("End");