// // function greeting()
// // {
// //     console.log("hello everyone");
// // }
// // greeting();

// // function add(a,b){
// //     let result=a+b;
// //     return result;
// // }
// // console.log(add(5,8));


// // const greet=()=>{
// //     console.log("hello everyone");
// // }

// // greet();

// // const add=(a,b)=>{
// //     let result=a+b;
// //     return result;
// // }
// // console.log(add(4,7));//arguments



// // // using callback function

// // const add1=(a,b,result)=>{
// //     result(a+b);
// // }
// // const display=(sum)=>
// // {
// //     console.log(`sum is ${sum}`);
// // }
// // add1(2,3,display);


// // const evennumber=(even)=>{
// //     for(let i=0;i<=10;i+=2){
// //         even(i);
// //     }
// // }
// // const display1=(num)=>{
// //     console.log(num);
// // }
// // evennumber(display);

// let array=[1,2,3,4,6,7,8];
// console.log(array);
// array=[1,'hello',2,'how',3,'are',4];
// console.log(array);
// console.log(array.length);
// console.log(array[3]);

// let fruits=["apple","banana","cherry","mango"];
// fruits.push("watermelon");
// console.log(fruits);

// //console.log(fruits.pop("mango"));

// // let fruit1=fruits.shift();
// // console.log(fruit1);
// // console.log(fruits);
// // fruits.unshift("watermelon","muskmelon");
// // console.log(fruits);
// // let fruit2=fruits.slice(2,4);
// // console.log(fruit2);
// // fruits.splice(1,2,"coconut");
// // console.log(fruits);

// // let animal=['lion','goat','cow','sheep',"elephant"];
// // let resanimal=animal.slice(2);
// // console.log(resanimal);

// // animal.splice(1,2,"tiger");
// // console.log(animal);


// // function greetings()
// // {
// // console.log("hello everyone");
// // }
// // greetings();

// // const greet=()=>{
// //     console.log("hello everyone");
// // }
// // greet();


// // function add(a,b)
// // { let result=a+b;
// //     return result;

// // }
// // console.log(add(5,6));

// // const sum=(a,b)=>
// // {
// //     let result=a+b;
// //     return result;
// // }
// // console.log(sum(4,5));

// // const even=()=>{
// //     for(let i=0;i<=10;i+=2){
// //         console.log(i);
// //     }
// // }
// // even();


// // const add2=(a,b,result)=>{
// //     result(a+b);
// // }
// // const display1=(result)=>{
// //     console.log("sum is",result);
// // }
// // add2(4,5,display1);

// let number5=[23,45,67,51,10,88];
// console.log(number5.length);

// let array6=["hi",1,"hello",2,"everyone",3];
// console.log(array6);
// number5.push(99);
// console.log(number5);
// let delresult=number5.pop();
// console.log(delresult);
// console.log(number5);
// number5.shift();
// console.log(number5);
// number5.unshift(100,101);
// console.log(number5);

// let fruits1=["apple","kiwi","mango","watermelon"];
// let subfruit=fruits1.slice(1,3);
// console.log(fruits1);
// console.log(subfruit);

// fruits1.splice(1,2,"muskmelon");
// console.log(fruits1);

let number9=[21,31,41,51,61,71];
number9.forEach((num,index)=>{
    console.log(index,num*2);

});

let number10=[22,33,44,55,66,77];
let newnumber10=number10.map((num)=>{
           return num+=5
});
console.log(newnumber10);

let number11=[100,101,400,500,900];
let evennumber=number11.filter((num)=>{
    return num%2==0;
});
console.log(evennumber);

let number12=[2,3,5,7,8];
let rednumber=number12.reduce((num,sum)=>{
    return sum+num;
});
console.log(rednumber);