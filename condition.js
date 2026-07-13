if(true) console.log("hello world");

if(458%5==0){
    console.log('good');
}
else{
    console.log('bad');
}

let va = 458745;
let key = va%48;

switch(key){
    case 1 :
        console.log("good");
        break;
    case 2:
        console.log("good2");
        break;
    default:
        console.log("bad");
}



const key2 = 2; //swtich case without break; will execute all from entry case.
switch(key2){
    case 1:
        console.log("1");
    case 2:
        console.log("2");
    case 3:
        console.log("3");
    case 4:
        console.log("4");
    case 5:
        console.log("5");
    default:
        console.log("not key");
        
}