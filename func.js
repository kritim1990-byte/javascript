function myfunction()
{
    console.log("welcome to javascript");

}
myfunction(); // calling or invoking function


function myfunc(msg) //parameter
{
    console.log(msg);

}
myfunc("hello everyone");//argument


// to calculate sum of two numbers
function sum(x, y) {
    let result = x + y;
    return result; // returns the sum
}

let val = sum(3, 5);
console.log(val);  // Output: 8

// arrow function
let result = (x, y) => {
    return (x + y);
}

console.log(result(3, 4));




// call back function:A function passed as an argument to another function.
//Used in array methods (map, filter, reduce)


function greet(name, callback) {        //name and callback are two variables
    callback(name);
}

function sayHello(n) {
    console.log("Hello " + n);
}

greet("Amit", sayHello);

