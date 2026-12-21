// for given array with Marks -> [85,97,44,37,76,60] find average marks of entire class

//  let marks = [85,97,44,37,76,60];
//  let sum=0 , avg ;
//  for (let i=0 ; i<marks.length ;i++){
//      sum = sum+marks[i];
 
//  }
 
//   avg = sum/marks.length;
//    console.log(avg);


//--------or---------//

// let marks = [85,97,44,37,76,60];
// let sum=0 , avg ;
// for (let i of marks){
//     sum = sum+i;
// }
//     avg = sum/marks.length;
//     console.log(avg);

// calculate the avg marks of student who scored more then 50 and also print pass else fail for less than 50   

 let marks = [85,97,44,37,76,60];
 let sum=0 , avg , count=0 ;

 for (let i of marks){
    if(i>50){
        console.log(i,"pass");
        sum=sum+i;
        count++;
     }
     else{
        console.log(i,"fail");
     }
 }
 if(count>0){
    avg = sum/count ;
    console.log(avg);
    console.log("Avg passing marks is :",avg);
 }
 else{
    console.log("NO passing marks found");
 }

