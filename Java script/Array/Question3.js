// Create an array to store companies -> ["BloomBerg","TCS","Wipro","Infy","HCL","CTS","Google","Microsoft"]

//a) Remove the first Company from an array 
//b) Remove Infy and add Ols in its place 
//c) Add Amazon at the end of array 

// a)
let companies = ["BloomBerg","TCS","Wipro","Infy","HCL","CTS","Google","Microsoft"];
console.log(companies.splice(0,1));
console.log(companies);

// b)
console.log(companies.splice(2,1,"ols"));
console.log(companies);

// c)
console.log(companies.push("Amazon"));
console.log(companies);