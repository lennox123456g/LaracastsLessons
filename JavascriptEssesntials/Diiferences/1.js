// + in js for concatenation , + in php is only for arithmetic and arrow for 
///Operators 


var str1 = 'Hello'
//Template strings 

var  str3 = `${str1}`, world; // Hello, world

//Minus sign in js only does subtraction .only + differs

//comparison operators 


//triple eqal sign if value and type are the same
//the identity 

// != inequality operator

//increment and decrement 
var num = 2++;
var num = 4--;

//spread operator
var array1 = [1,2,3,]
var array2 = [...array1,5,6] //[1,2,3,4,5,6]


///rest operator
function sum( ...args){
    return args.reduce((a,b) => a + b, 0); 
}

sum(1,2,3,4,5);//any number of arguments as we want