// console.log("object");

// const jsuser = {
//     name : 'nitin',
//     surname : 'pandey',
//     age : 100
// }
// console.log(jsuser.name);
// // console.log(jsuser.[name]); //give error
// console.log(jsuser['surname']);

// const user2 = {
//     'name' : 'ABC',
//     'surname' : 'XYZ'
// }
// console.log(user2.name); 
// console.log(user2['name']);

///////// use of symbol  /////////

let obj = {
    name : 'xyz',
    surname : 'jkf',
    age : 456
}
console.log(obj);

obj.age = 789;
console.log(obj);

Object.freeze(obj); //object can be update further
obj.age = 999;
console.log(obj);

console.log(Object.keys(obj));
console.log(Object.values(obj));
console.log(Object.entries(obj));



