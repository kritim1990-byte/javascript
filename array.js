// let marks=[97,89,98,77,85,65,94,50];
// console.log("marks ofstudents are:",marks);
// console.log(marks[3]);
// let size=marks.length;//gives lenght of array
// console.log(`length of array is ${size}`);




// // to find average marks:
// let mark=[85,97,44,37,76,60];
// let sum=0;
// for (let i of mark)
// {
//     sum=sum+i;
// }
// let avg=sum/mark.length;
// console.log("average marks:",avg);



let marks=[23,34.67,98];
let sum=0;
for (let i of marks)
{

    sum=sum+i;

}
let avg=sum/marks.length;

// // Array methods in Javascript

// // how to concat two arrays:
// let ar1=["apple","Banana","cherry","litchi","mango","watermelon"];
// let ar2=["guava","strawberry"];
// let ar4=["plum","lemon"];
// let ar3=ar1.concat(ar2,ar4);
// console.log(ar3);

// // pop():delete fron the end
//  let delfruit=ar1.pop();
//  console.log("deleted:",delfruit);

//  // push():add to end;
//  ar2.push("papaya");
//  console.log(ar2);

//   // to convert array to strings
//  console.log(ar3.toString());
//  console.log(ar3);
//  marks=[44,55,66,77,88,99];
//  console.log(marks.toString());
//  console.log(marks);

//   // unshift(): to add in start

//  marks.unshift(100);
//  console.log(marks);
 
//   // shift(): to delete from start
//  marks.shift(100);
//  console.log(marks);

//   // slice(): returns piece if array
//  let fooditem=["pizza","buger","paneer","momos","tacos","chips"];
//  let foodslice=fooditem.slice(0,4); // starting from 0th position upto 4th item
//  console.log(foodslice);
//  foodslice=fooditem.slice(3);
//  console.log(foodslice);

//  //splice():change original array(add,remove,replace)
//   let studentmark=[100,90,80,70,60,50,40,30,20,10];
//   studentmark.splice(3,2,55,65);
//   console.log(studentmark);// [100, 90, 80, 55, 65, 50, 40, 30, 20, 10]
// studentmark.splice(4,0,95);//Start the operation at index 4 (before).
// console.log(studentmark);
// studentmark.splice(5);  
// console.log(studentmark);

// nested array
let arraynested=[1,2,[3,4,5]];
console.log(arraynested);


// two dimensional array
const matrix=[
[1,2,3],
[4,5,6],
[7,8,9]
];
console.log(matrix);



  








