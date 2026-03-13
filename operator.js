let a=10;
let b=5;
//uniary operator
console.log("a=",a);
console.log("b=",b);
a++;
console.log("a after increment:",a);
a--;
console.log("a after decrement:",a);
// post and pre increment/decrement
console.log("a++=",a++);
console.log("++a=",++a);
console.log("a--=",a--);
console.log("--a=",--a);

//Assignment operators
let c=20;
console.log("c=",c);
c+=5;//c=c+5
console.log("c after c+=5:",c);
c-=3;//c=c-3
console.log("c after c-=3:",c);

//comparison operators
let x=10;
let y=5;
console.log("x==y:",x==y);
console.log("x!=y:",x!=y);
console.log("x>y:",x>y);
console.log("x<y:",x<y);
console.log("x>=y:",x>=y);
console.log("x<=y:",x<=y);

//equality operators
let u=10; // number
let v="10";// string
console.log("u==v:",u==v);//loose equality
console.log("u===v:",u===v);//strict equality

//logical operators
let m=10;
let n=5;
console.log("m>n && m==10:",m>n && m==10);
console.log("m<n || m==10:",m<n || m==10);
console.log("m<n || m==5:",m<n || m==5);
console.log("!(m>n):",!(m>n));

// ternary operator
let num=5;
let result=(num%2==0) ? "even" : "odd";
console.log("The number is",result);
