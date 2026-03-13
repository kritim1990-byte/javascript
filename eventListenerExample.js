let button1=document.querySelector("#btn1");
button1.addEventListener("click",()=>{
    console.log("button is clicked");
});


// With addEventListener(), you can attach multiple functions to the same event on the same element.
// we can access event object also
button1.addEventListener("click",(e)=>{
    console.log("Click me");
    console.log(e);
    });

   // Call back reference should be same  
    button1.addEventListener("click", handler3=()=>{
        console.log("clickme!");

    });


button1.removeEventListener("click",handler3);




//to change color of text on hover
    
    let paragraph = document.querySelector(".para");

    paragraph.addEventListener("mouseover",()=>{
        paragraph.style.color="yellow";

    });
    paragraph.addEventListener("mouseout",()=>{
        paragraph.style.color="black";
    });

    

    









    
    
    
    
    // blur and focus

let pwd = document.querySelector("#password");
let message = document.querySelector(".message");

pwd.addEventListener("focus", () => {
  pwd.style.backgroundColor = "#e0f7fa";
  message.style.display = "block";
});

pwd.addEventListener("blur", () => {
  pwd.style.backgroundColor = "";
  message.style.display = "none";
});