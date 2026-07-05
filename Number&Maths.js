let balance = 1000000
console.log(balance);
console.log(typeof balance);

const bal = balance.toString; //will not print bal, it prints functions
console.log(bal);

const bal2 = balance.toString(); //use () to print bal
console.log(bal2);
console.log(typeof bal2);


console.log(balance.toLocaleString()); //default standard

console.log(balance.toLocaleString('en-us')) //print in US standard;

balance = balance/7;
console.log(balance);

console.log(balance.toFixed(4));
console.log(balance.toPrecision(4));

console.log(typeof (balance.toFixed(4))); //return type string
console.log(typeof (balance.toPrecision(4)));

////// Maths ////

console.log(Math);
console.log(typeof Math);

console.log(Math.abs(-45));
console.log(Math.round(3.5));
console.log(Math.ceil(4.0000002));
console.log(Math.floor(5.999999));
console.log(Math.random());
console.log((Math.random()*10)+1); //result between 1 to 11 
console.log(Math.floor((Math.random()*10)+1)); //result between 1 to 11 
console.log(Math.pow(27,8));
console.log(Math.sqrt(25));
