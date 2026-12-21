/*
what do you mean by the promises in js ? What are Promises in JavaScript?

A Promise in JavaScript is an "object" that represents the result of an asynchronous operation.

In simple words:

A Promise means: "I will give you the result in the future, either successfully or with an error."

For example:
You order food online.
The restaurant accepts your order.
You wait for the food.
Eventually, your food arrives or the order gets cancelled.

This is exactly how a Promise works!

1. ====================Why do we need Promises?=======================
JavaScript performs asynchronous operations such as:

Fetching data from an API.
Reading files.
Making server requests.
Waiting for a particular task to complete.

These operations take time. We don't want JavaScript to stop executing other code while waiting.

Promises help us handle these operations.

2. ===================Three states of a Promise==================

A Promise has three states:

1. Pending => Waiting for the result => The operation is still running.

2. Fulfilled => Success => Operation completed successfully.

3. Rejected => Failure => Operation failed with an error.

Failure => Operation failed with an error.

Remember:

Pending = Result is not available yet.

Fulfilled = Task completed successfully.

Rejected = Task failed.

*/

// ========================3. How to create a Promises=====================
// Let's understand with a simple example.

// Understand these two keywords:

/*
- resolve() → Called when the operation is successful.
- reject() → Called when the operation fails.
Here, success = true, so the Promise will be fulfilled.

*/
const promiseOne = new Promise(function(resolve, reject) {

    let success = true;

    if (success) {
        resolve("Task completed successfully!");
    } else {
        reject("Something went wrong!");
    }

});



//============= 4. How to consume a Promise?========================
// We use .then() and .catch() to handle the result.
// .finally() executes whether the Promise is successful or rejected.

// promiseOne
    promiseOne.then(function(result) {
        console.log(result);
    })
    .catch(function(error) {
        console.log(error);
    })  .finally(() => {
        console.log("Promise execution completed");
    });


// Working:
// - .then() executes when the Promise is fulfilled.
// - .catch() executes when the Promise is rejected.