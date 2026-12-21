/* ========== Date and time===================

javaScript does not have a date data type. However, you can use the Date object and its methods to 
 work with dates and times in your applications. The Date object has a large number of methods for setting,
  getting, and manipulating dates. It does not have any properties.

  type of (mydate) => object
  */

  let mydate = new Date() // create as an object 
  // console.log(mydate); // unreadable format (2026-10-15T12:59:06.148Z)
  // console.log(mydate.toString()) // readable format 
  // console.log(mydate.toDateString())
  // console.log(mydate.toISOString()) //work as to string
  // console.log(mydate.toJSON())  //show Date only
  // console.log(mydate.toLocaleDateString()) // date
  // console.log(mydate.toLocaleString()) //
  // console.log(mydate.toTimeString())// time 


  let createDate = new Date(2023, 10, 15, 12, 30, 30) // year , month , date , hour , minute , second

  // console.log(createDate.toLocaleString())

  let myTimeStamp = Date.now()
  console.log(myTimeStamp);  // here it will give the time in milliseconds from 1970 to now

  console.log(createDate.getTime()); // here it gives my time in milisecond

  console.log(Math.floor(Date.now()/1000)) // gives me times in second

  let myDate = new Date();

  console.log(myDate.getMonth()+1) // bcz in code month will start from zero


  // it is used to create a date object in a date then define a property 
  // myDate.toLocaleString('default',{
  //   weekday : "long",
  //   day : "numeric",
  //   dateStyle : "full",
  //   month : "numeric"
  // })

  
  