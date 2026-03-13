

let modebutton=document.querySelector("#mode");
let body=document.querySelector("body");

// console.log(modebutton);
let currentmode="light";     //change to dark

modebutton.addEventListener("click",()=>{
   if(currentmode=="light")
   {
currentmode="dark";
body.classList.remove("light");
body.classList.add("dark");
// document.querySelector("body").style.backgroundColor="black";
   }else {
    currentmode="light";
    body.classList.remove("dark");
    body.classList.add("light");}
// document.querySelector("body").style.backgroundColor="white";
   console.log(currentmode);
});
