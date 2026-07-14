arr = [1,2,3,4,5,6,7,8,9];

for(let idx = 0; idx < arr.length; idx++){
    console.log(arr[idx]);
}
arr = [1,2,3,4,5,6,7,8,9];

let idx = 0
while(idx < arr.length){
    console.log(`${arr[idx]} element`);
    idx++;
}

do{  //will run atleast one time
    console.log(`${arr[idx]} element - do`);
    idx++;
}while(idx<arr.length)

idx=0
do{
    console.log(`${arr[idx]} element - do`);
    idx++;
}while(idx<arr.length)


for(let num of arr){
    console.log(num);
}

//For-In loop iterate over index, not values
let arr2 = ["spider-man", "iron man", "hulk"]
for(let num in arr2){
    console.log(`${num} - in`); //indices
}
for(let num in arr2){
    console.log(`${arr2[num]} - in`); //values
}

// forEach is array method, which execute function for each element of array
arr2.forEach(function (val){
    console.log(val);
})


let print=(val)=>{
    console.log(val, "-FE2");
}
arr2.forEach(print);


arr2.forEach((val)=>{
    console.log(val,"-FE3");
})


// even ForEach has function but it's return type is undefined
let vara = arr2.forEach((val)=>{
    console.log(val,"-FE4");
    return val; 
})
console.log(vara);
console.log(typeof vara);

