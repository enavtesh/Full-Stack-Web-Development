// //  using two api we can create a json formated data into structure way 

// //  random user - data uthaya or usko given json formatter m dal diya 
// //  json formatter - m jake usko rkh diya or usko analysis kr
// //  json format m kai sara data present huta h 
// JSON is not an API itself. It is a data format that APIs commonly use to exchange information.

/*

Rule 1): Property names must use double quotes {"name" : "navtesh"}

Rule 2:) Use a colon between the key and value { "name" : "Navtesh" }

Rule 3) : Do not put a trailing comma after the last property
  Correct JSON:
{
  "name": "Navtesh",
  "course": "BTech"
}
Rule 4) JSON does not support comments
This is invalid JSON:
{
  "name": "Navtesh" // user's name
}

// ============== datatypes we can define in an json========
1) string 
2) Number
3) Boolean 
4) Null
5) array 
6) Object
*/
// =========== Json Stringify=========
// 1. JSON.stringify() — JavaScript object to JSON string
const obj ={
    name : "navtesh",
    class : "8th",
}
const jsonData = JSON.stringify(obj);
console.log(jsonData);
console.log(typeof jsonData);

// =========== json parse=============
// 2) 7. JSON.parse() — JSON string to JavaScript value
// Now suppose you receive JSON text:
const jsonData1 = '{"name":"Navtesh","age":21}';

const user = JSON.parse(jsonData);

console.log(user.name);
console.log(user.age);
console.log(typeof user);


// {
//   "results": [
//     {
//       "gender": "male",
//       "name": {
//         "title": "Mr",
//         "first": "Macit",
//         "last": "Erdoğan"
//       },
//       "location": {
//         "street": {
//           "number": 4084,
//           "name": "Şehitler Cd"
//         },
//         "city": "Bayburt",
//         "state": "Rize",
//         "country": "Turkey",
//         "postcode": 11572,
//         "coordinates": {
//           "latitude": "71.0158",
//           "longitude": "-60.8783"
//         },
//         "timezone": {
//           "offset": "+5:30",
//           "description": "Bombay, Calcutta, Madras, New Delhi"
//         }
//       },
//       "email": "macit.erdogan@example.com",
//       "login": {
//         "uuid": "a5b65da0-5f0f-46a9-a95a-c8c7964972b4",
//         "username": "greenmouse824",
//         "password": "manchester",
//         "salt": "w0a7yOMA",
//         "md5": "7f65a8fb12e45cda30fd66d1251fdfcc",
//         "sha1": "ff7c85d77ca9fd70e76ac9bdb9ec8d0c4d57b7cc",
//         "sha256": "3a0ebfe05cf20f23c7ec0ce3e7821eac94b56b0632647e7ccf01d43dc1ff4b0a"
//       },
//       "dob": {
//         "date": "1974-04-30T13:44:00.205Z",
//         "age": 51
//       },
//       "registered": {
//         "date": "2018-04-07T13:40:32.455Z",
//         "age": 7
//       },
//       "phone": "(632)-641-7263",
//       "cell": "(017)-080-3364",
//       "id": {
//         "name": "",
//         "value": null
//       },
//       "picture": {
//         "large": "https://randomuser.me/api/portraits/men/46.jpg",
//         "medium": "https://randomuser.me/api/portraits/med/men/46.jpg",
//         "thumbnail": "https://randomuser.me/api/portraits/thumb/men/46.jpg"
//       },
//       "nat": "TR"
//     }
//   ],
//   "info": {
//     "seed": "2e25dd1f05392c8e",
//     "results": 1,
//     "page": 1,
//     "version": "1.4"
//   }
// }



//  baad m pata laga ki 
// object {2} 
// result [1]
// info {4}