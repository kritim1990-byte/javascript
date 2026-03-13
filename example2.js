// let button1=document.querySelector("#btn1");
// button1.onclick=()=>{
//     console.log("button is clicked");
//     let l=10;
//     let b=20;
//     let area=l*b;
//     console.log(`area is ${area}`);
// };

// let div1=document.querySelector(".box");
// div1.onmouseover=()=>{
//     console.log("print text on hover");
// };

// // to display current date and time onclick of button
// let button2=document.querySelector("#btn2");
// button2.onclick=()=>{
//     let currentdatetime=new Date();
//     console.log(currentdatetime.toLocaleString());
// };

let button1=document.querySelector("#btn1");
button1.addEventListener("click",()=>{
    console.log("click me!!!");
});

button1.addEventListener("dblclick",()=>{
    console.log("clicked twice!!!");
});

button1.addEventListener("mouseover",()=>{
    console.log("print this text on hover");
});

button1.addEventListener("mouseout",()=>{
    console.log("print this text on mouseout");
});