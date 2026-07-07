console.log(`some more with objects`);

const user = {
    name : 'ABC',
    age : 20,
    details : {
        Address : 'Delhi',
        Country : 'India',
        ID : {
            Passport : 123123,
            Bank_Details : 45454545,
            Permit : true
        }
    }
}

//acessing object
console.log(user);
console.log(user.details);
console.log(user.details.ID);

console.log(user.detail?.ID); //return undefinned, will check it if detail exist, which is not, so no further checks
// console.log(user.detail.ID); //throws error because detail not exist and undefinned.ID is error

/////combining objects///////


const jsuser = {
    name1 : 'nitin',
    surname2 : 'pandey',
    age1 : 100
}
const jsuser2 = {
        name2 : 'xyz',
        surname2 : 'abc',
        age2 : 1000
    }
    const jsuser3 = {
            name3 : 'vds',
            surname3 : 'pasfgndey',
            age3 : 100
        }
        
        const obj4 = {jsuser,jsuser2,jsuser3} //object of object
        console.log(obj4);
        
        const obj5 = {...jsuser,...jsuser2,...jsuser3} //placeholder
        console.log(obj5);

const obj6 = Object.assign({},jsuser,jsuser2,jsuser3) // asigning method
console.log(obj6);

//functions for object///


let jsuser7 = {
    name1 : 'nitin',
    surname2 : 'pandey',
    age1 : 100
}
console.log(jsuser7);

jsuser7.address = 'delhi';

console.log(jsuser7);

jsuser7.greeting = function(){
    console.log(`Good Morning ${jsuser7.name1}`);
}
console.log(jsuser7);
jsuser7.greeting();

jsuser7.bye = ()=>{
    return `bye ${jsuser7.name1}`;
}
console.log(jsuser7.bye());
