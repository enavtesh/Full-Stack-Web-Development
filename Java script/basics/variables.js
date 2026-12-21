const accountId = 12345
let accountName = " navtesh rathod "
let accountEmail = "navteshrathod2411@gamil.com"
let accountPassword = "123345"
let accountCity = "jaipur"

// accountId = 123456 // account id can't be change because it is declare as a const variable

accountEmail = "navtesh@2411"
accountPassword = "123"
accountCity = " delhi"

console.log(accountId)


console.table([accountId, accountName, accountEmail, accountPassword, accountCity])

//  Always declare variables

// 2. Always use const if the value should not be changed

// 3. Always use const if the type should not be changed (Arrays and Objects)

// 4. Only use let if you cannot use const

// 5. Never use var if you can use let or const.

// // const :
// Constant Objects and Arrays
// The keyword const is a little misleading.

// It does not define a constant value. It defines a constant reference to a value.

// Because of this you can NOT:

// Reassign a constant value
// Reassign a constant array
// Reassign a constant object
// But you CAN:

// Change the elements of constant array
// Change the properties of constant object
