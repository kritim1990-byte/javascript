// for in loop : used for objects and arrays


let student={
    fullname:"kriti",
    marks:88,
    isPass:true,
    branch:"computer science"
}
for(let key in student)
{
    console.log("key=",key,"value=", student[key]);

}