// to count number of vowels in given string

function countvowel(str)
{
 let count=0;
 for(let ch of str)
 {
    if(ch=='a'|| ch=='e'||ch=='i'||ch=='o'||ch=='u')
    {
        count++;
    }
    }
    console.log(count);
}

countvowel("javascript");


// arrow function
const countv=(str)=>{               //countv is a variable storing array function
    let count=0;
 for(let ch of str)
 {
    if(ch=='a'|| ch=='e'||ch=='i'||ch=='o'||ch=='u')
    {
        count++;
    }
    }
    console.log(count);
}

countv("kriti");
