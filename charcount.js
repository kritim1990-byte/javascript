/*a program to count how many times a character
 appears in a string using a loop.*/
 let str = "javascript";
let charToFind = "a";
let count = 0;

for (let ch of str) {
    if (ch === charToFind) {
        count++;
    }
}

console.log("Character", charToFind, "appears", count, "times");