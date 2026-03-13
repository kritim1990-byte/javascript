let str1="welcome";
console.log(str1);

console.log(str1[1]);

let specialstring=`this is a template string`;
console.log(specialstring);
console.log(typeof specialstring);

// using Template literals
let book={
    subject:"science",
    price:350,
    edition:2,
};
// let output=console.log("the price of my",book.subject,"book is",book.price,"rupees");
// console.log(output);

let output=`the price of my ${book.subject} book is ${book.price} rupees.`; //string interpolation
console.log(output);
let sum=`the sum is ${1+2+3}`;
console.log(sum);
console.log("welcome to \n javascript class"); // \n for next line
let str="welcome to \t javascript class";
console.log(str.length);

// string Methods
str="javascript";
let strupper=str.toUpperCase();
console.log(strupper);

str="WELCOME";
let strlower=str.toLowerCase();
console.log(strlower);
 str="         interested in javascript     ";
 let strtrim=str.trim();
 console.log(strtrim);

 // slice()
 str="welcome";
 console.log(str.slice(0,4));
 console.log(str.slice(3)); // prints all after position 3

 // concatenation
 let str3="welcome to ";
 let str4="javascript";
 let str6=" class";
 let str5=str3.concat(str4,str6);
 console.log(str5);
 str5=str3+str4+str6;
 console.log(str5);
  
 // string replace
 let grass="cowcow";
console.log(grass.replaceAll("c","h"));

// charAt()
animal="lion is king of forest";
console.log(animal.charAt(1)); //i












