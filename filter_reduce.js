// filter():Filters based on condition,Returns a new array,Used for selection

let num = [10, 20, 5, 30];

let result = num.filter(num => num > 10); // filters based upon condition

console.log(result);


// reduce():Reduces array to single value,Used for sum, max, count

// to find maximum number
let nums = [5, 12, 3, 21, 8];

let max1 = nums.reduce((max, cur) => {  //acc is any variable which stores the running result
    return cur > max ? cur : max;
}, nums[0]);

console.log(max1);

//to find total sum
let array1=[10,20,30,40,50];
let sumarray=array1.reduce((total,num)=>{
    return total+num;
},0);
console.log(sumarray);


//find()
let array2=[10,45,67,36,99,81];
let findnum=array2.find((num)=>{
    return num>=77;
});
console.log(findnum);



