const checktrue = (value)=>{
        if(value){
            console.log("true");
        }
        else console.log("false");
        
}

checktrue(1);
checktrue(2);
checktrue("0");
checktrue(0);
checktrue(true);
checktrue(false);
checktrue("");
checktrue("0");
checktrue([]);
checktrue({});
checktrue(NaN);
checktrue(undefined);
checktrue(checktrue(true)); //false because inner function doesn't return anything
checktrue(checktrue(false));
checktrue(checktrue());

let age = 19
console.log( age > 18 ? true : false);
