// // Array of objects

// let orders=[
//     {id:123,customername:"kriti",age:30},
//     {id:234,customername:"john",age:35},
//     {id:345,customername:"jack",age:25}
// ];
// console.log(orders[2]);
// console.log(orders[1].age);
// orders.forEach((order) => {
//   console.log(order.customername, order.id);
// });

// // how to delete a property

// delete orders[0].customername;
// console.log(orders);

// for(let i=0;i<orders.length;i++){            //traverses through loop
//     console.log(orders.customername);
// }

// orders.forEach((order,index)=>{                // using forEach
//     console.log(index,order.customername);

// });




// const order1=orders.filter((value)=>{
//     return value.age>=30;


// }); console.log(order1);


// const orderf=orders.find((value)=>{
//     return value.customername=='kriti';
    
// })
// console.log(orderf);

const student={
    fullname:"kriti",
    marks:92.2,
    printmarks: ()=>{
        console.log("marks=",this.marks);   //student.marks
    }

};

let arr=["apple","mango","cherry"];
console.log(arr);

let employee={
    calctax(){
        console.log("tax rate is 10%");
    },
};

let employee1={
    salary:10000,
    calctax(){
    //    console.log("tax rate is 20%"); 
    }

};


Object.setPrototypeOf(employee1, employee);   //employee1 inherits from employee
employee1.calctax();   //employee1 can access calctax method from employees

class toyotacar{
    constructor(brand,mileage){
        console.log("creating new object");
        this.brandname=brand;
        this.mileage=mileage;
    }
    start(){
        console.log("start");
    }
    stop(){
        console.log("stop");
    }

    // setbrand(brand){
    //     this.brandname=brand;  //this:each individual object
    // }
}

//creating object through classes

let fortuner=new toyotacar("fortuner",13);    //constructor invoked
console.log(fortuner);
//fortuner.setbrand("fortuner");
let lexus=new toyotacar("lexus",12);    //constructor invoked
console.log(lexus);

// object is of type toyota car because object is made from class.