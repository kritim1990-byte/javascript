let form1=document.querySelector("#f1");
let addinput1=document.querySelector("#addtask");
let tasklist1=document.querySelector("#tasklist");
form1.addEventListener("submit", (evt)=> {
    evt.preventDefault();//method that stops the browser’s default behavior for an event preventDefault() stops the browser’s default behavior, so the page does not reload..
    let tasktext=addinput1.value.trim();
    if (tasktext==""){
        alert("please enter a task");
         return;   //stops further execution
    }
let elementlist=document.createElement("li");
elementlist.textContent=tasktext;
tasklist1.appendChild(elementlist);
addinput1.value="";

let elementdelete=document.createElement("button");
elementdelete.innerText="❌";
elementdelete.className="deletebtn";
elementlist.append(elementdelete);

});


tasklist1.addEventListener("click", (evt) => {
    

    if (evt.target.classList.contains("deletebtn")) {
        evt.target.parentElement.remove();
    }

});