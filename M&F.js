console.log("map and filter");


//map : store key value pair; unlike objects it's remember inertion order;
let m = new Map();
m.set("IN","India")
m.set("us","United States of America")
m.set("AUS","Austrelia")
m.set("RS","Russia")

// console.log(m);

m.set("IN","India")
// console.log(m);

m.set("IN","INDIA")
// console.log(m);

m.set("in","INDIA")  //key is different
console.log(m);

for(let [key,value] of m){
    console.log(key,value);
}

for(let [key,value] in m){  //works on object, not map
    console.log([key,value]);
}


////////////////objects//////////////////////
let obj = {
    user : "nitin",
    age : 999,
    Degree : "Btech CSE"
}
for(let key in obj){ 
    console.log(key);
}
for(let value in obj){ 
    console.log(obj[value]);
}


let obj2 = [{
    user : "nitin",
    age : 999,
    Degree : "Btech CSE"
},
{
    user : "sh",
    age : 854,
    Degree : "Btech CSE"
},
{
    user : "pandey",
    age : 278,
    Degree : "Btech CSE"
}
]

obj2.forEach((key) => {
    console.log(key.user);
});

/////////////////// \n objects \n //////////////////

console.log("Filter"); //filter can return. A better version of forEach

let num = [1,2,3,4,5,6,7,8,9]
const mynum = num.filter((val)=>(val>5)); //implicite return
console.log(mynum);

const num2 = num.filter((val)=>{
    return (val%2);
})
console.log(num2); // 0 = false, 1 = true

//filter(): returns elements that satisfy a condition
// map() : returns a new array by transforming each element.
const num3 = num.map((val)=>val%2)
console.log(num3); 