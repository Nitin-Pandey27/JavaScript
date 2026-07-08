(function greet(user) {
    console.log(`hello ${user}`);
})('ABC');

//arrow function //';' is important if there are 2 IIFE
((num)=>{ 
    console.log(num*10);
})(50);

((name)=>{console.log(`Hello ${name}`);
})('Nitin');