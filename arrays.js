console.log("Arrays");

let arr = [1,2,3,4,5,'nitin'] //in js, arrays can be more than of 1 data type
console.log(arr[5]);
console.log(arr);


const arr1 = new Array(1,2,3,4)
console.log(arr1);

let newArr = [1,2,3,4,5,6]
newArr.push(38);
console.log(newArr);
newArr.pop();
console.log(newArr);
newArr.unshift(18); //add 38 at idx=0 and shift all by +1
console.log(newArr);
newArr.shift() // remove element at idx=0
console.log(newArr);

console.log(newArr.includes(5));
console.log(newArr.join('-')); //add '-' between each element
console.log(newArr.join(arr)); // newArr[0]arr newArr[1]arr .............
console.log(newArr.includes(18));
newArr.slice(1,3);
console.log(newArr);
newArr.splice(1,3);
console.log(newArr);

console.log(Array.from("Nitin"));

console.log(Array.from({name:"pandey"})); //return empty object beacuse object can't be iterated

let s1=100
let s2=200
let s3=300

// console.log(Array.from(s1,s2,s3)); // not eork beacuse .from work by iterator
console.log(Array.of(s1,s2,s3));

let arr4 = arr.concat(newArr);
console.log(arr4);

console.log([...arr,...arr4,...newArr]); //spead

