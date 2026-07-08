// console.log(`Functions`);

// function greet() {
//     console.log("Good Morning");
// }
// function greet1(username) {
//     console.log(`Good Morning ${username}`);
// }

// greet();
// greet1('User');
// // console.log(greet()); //undefined
// // const result = greet(); 
// // console.log(result); //similar reasone for undefined



// greet; //referrence
// console.log(greet);

// function add(num1,num2) {
//     return num1 + num2;
// }
// console.log(add(4,5));
// console.log(add('4',5));

// function sum(num,num3) {
//     return num+num3;
// }
// console.log(sum(500,400,300,800)); //only add 1st 2 numbers


/////for objects/////

const user = {
    Uname : 'ABC',
    age : 99,
    greet : function(){console.log(` hello ${user.Uname}`);
    }
}
user.greet();

function objectInfo(anyobj) {
    console.log(`Username is ${anyobj.Uname} and age is ${anyobj.age}`);
}

objectInfo(user);

//Arrow Function
const objectInfo2 = (anyobj) =>{
    console.log(`Username : ${anyobj.Uname} \nand age : ${anyobj.age}`);
}
objectInfo2(user);

const adding = (num1, num2) => {
    return num1 + num2;
    console.log("after return"); //will not execute 
}
console.log(adding(5,8));
