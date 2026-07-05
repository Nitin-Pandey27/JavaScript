console.log("hello")
let a = 10;
let b = a;
a+=10;
console.log(a);
console.log(b);

let user = {
    username : "nitin",
    age:21
};
let user2 = user;
let user3 = {...user}
console.log(user2);
user.username = "nitin pandey";
console.log(user2);
console.log(user3);


console.log(typeof user3);
