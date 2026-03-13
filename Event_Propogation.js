//bubble phase
let div1=document.querySelector(".card");
let button1=document.querySelector("#btn");

div1.addEventListener("click",()=>{
    console.log("product card clicked");
});
button1.addEventListener("click",(event)=>{
    console.log("Add to cart is clicked");
    event.stopPropagation();
});














//Capturing Phase :enabled (third parameter=true)
// let div1 = document.querySelector(".card");
// let button1 = document.querySelector("#btn");

// div1.addEventListener("click", () => {
//     console.log("Product card clicked (Capturing)");
// }, true);

// button1.addEventListener("click", () => {
//     console.log("Add to cart is clicked (Target)");
// }, true);