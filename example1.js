

// let button1=document.querySelector("#btn1");
// button1.addEventListener("click",(evt)=>{
//      console.log("button is clicked");
//      console.log(evt.target);
//      console.log(evt.type);
     
     
// });

// button1.addEventListener("mouseover",func=()=>{
//      console.log("print text");
// });
// button1.addEventListener("mouseover",()=>{
//      console.log("print some new text");
// });

// button1.addEventListener("dblclick",func1=()=>{
// console.log("clicked two times");
// });

// button1.removeEventListener("dblclick",func1);
// button1.removeEventListener("mouseover",func);

//to change color of text on hover

// let paragraph=document.querySelector(".para");
// paragraph.addEventListener("mouseover",()=>{
//      paragraph.style.color="yellow";

// });
// paragraph.addEventListener("mouseout",()=>{
//      paragraph.style.color="black";
// });










// toggle button

// let modebutton=document.querySelector("#mode");
// let body1=document.querySelector("body");

// let currentmode="light";
// modebutton=addEventListener("click",()=>
// {if(currentmode=="light")
// {
//     currentmode="dark"; 
//     body1.classList.remove("light");
//     body1.classList.add("dark");
// }
// else{
//      currentmode="light";
//      body1.classList.remove("dark");
//      body1.classList.add("light");
     
// }  console.log(currentmode);

// });











//  let button1=document.querySelector("#btn1");
// // button1.addEventListener("click",()=>{
// //      console.log("button is clicked");
// // });

// // button1.addEventListener("click",func=()=>{
// //      console.log("button is clicked by handler2");
// // });

// // button1.removeEventListener("click",func);



// //  button1.addEventListener("dblclick",()=>{
// //      console.log("button clicked twice");
// //  });

//  button1.addEventListener("mouseover",(evt)=>{
//      console.log("print this text on hover");
//      console.log(evt.target);
//      console.log(evt.type);
//  });

//  let paragraph=document.querySelector(".para");
//  paragraph.addEventListener("mouseover",()=>{
//      paragraph.style.color="yellow";
//  });

//  paragraph.addEventListener("mouseout",()=>
// {
// paragraph.style.color="black";
// });







//focus and blur event
let pwd=document.querySelector("#password");
let message1=document.querySelector(".message");
pwd.addEventListener("focus",()=>{
     pwd.style.backgroundcolor="light-green";
     message1.style.display="block";
});

pwd.addEventListener("blur",()=>{
     pwd.style.backgroundcolor="";
     message1.style.display="none";
});









