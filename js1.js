// // alert("hello everyone");
// // prompt("enter your name");
// // confirm("are you sure you want to proceed?");
// console.log("This is a log message.");
// var fullname="John";
// console.log("Hello, " + fullname + "! Welcome to JavaScript programming.");
// var fullname="jimmy";
// console.log(fullname);
// let a=10;
// console.log(a);
// a=20;
// console.log(a);
// const pi=3.14;
// let b=20;
// console.log(b);
// let city="london";
// console.log(city);
// let ispass=true;
// console.log(ispass);
// let z=undefined;
// console.log(z);
// let y=null;
// console.log(y);
// let c=BigInt(123);
// console.log(c);
// let d=Symbol("hello");
// console.log(d);
// let student={
//     fullName:"kriti",
//     age:25,
//     isEnrolled:true,
//     marks:9.2,
// }
// console.log(student);
// console.log(student.age);
// console.log(student["fullName"]);
// // Arithmetic operators in javascript
// let e=10;
// let f=5;
// console.log(e+f);
// console.log(e-f);
// console.log(e%f);
// let g =console.log(e+f);
// //exponentiation operator
// let h=console.log(e**f);//e power f

// // increment and decrement operators
// let i=10;
// console.log(i++); 
// console.log(++i);
// console.log(i--);
// console.log(--i);
// i=i+1;
// console.log(i);
// i+=1;
// console.log(i);

// // comparison operators
// let m=10;
// let n=10;
// console.log("m==n",m==n);

// let u=parseInt(prompt("enter first number?"));
// let v=parseInt(prompt("enter second number"));
// let result=u+v;
// console.log("sum is"+result);


document.addEventListener("DOMContentLoaded", () => {

    for (let i = 1; i <= 4; i++) {
        const divs = document.createElement("div");
        divs.className="box";
        divs.textContent = `Box ${i}`;
        document.body.appendChild(divs);
    }

});




