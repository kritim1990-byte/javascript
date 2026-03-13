let button1=document.querySelector("#btn1");
button1.onclick=()=>{ 
    console.log("button was clicked");
    let l=10;
    let b=20;
    let area=l*b;
    console.log(`area of rectangle is ${area}`);

};




let box1=document.querySelector(".box");
box1.onmouseover=()=>{
    console.log("you are inside box");
};

// event object

let button2=document.querySelector("#btn2");
button2.ondblclick = (evt)=> {
    console.log(evt);
    console.log(evt.type);
    console.log(evt.target);
};

let button3=document.querySelector("#btn3");
button3.onclick=()=>{
let currentdatetime= new Date();  // a special inbuilt function that creates a date object
console.log(currentdatetime.toLocaleString());

};




