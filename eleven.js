function greetings()
{
    console.log("hello everyone");

}
greetings();


const greet=()=>{
    console.log("hello everyone");
}
greet();

//function to add two numbers
function add(a,b){
    let result=a+b;
    return result;// return result back to function

}
console.log(add(5,6));

const sum=(a,b)=>{
    let result=a+b;
    return result;
} 
console.log(sum(5,6));

const even=()=>
{
    for(let i=0;i<=10;i+=2)
    {
        console.log(i);
    }
}
even();


// using callback function
const add1=(a,b,result)=>{
result(a+b);
}
const display=(result)=>
{
    console.log(`sum is ${result}`);
}

add1(4,5,display);
   
