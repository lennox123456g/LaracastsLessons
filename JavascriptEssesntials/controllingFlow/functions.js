//all types are defined using function sin javcript unlike php 


alert(sum(1,2)) //its result is  a product of hoisting
alert(diff(4,2)) //this cause errors becuase its from a function expression which must first execute 
///Function decalarations 
function doNothing(){
    //returns undefined  by default
}

//so we can assign it 
var  foo = doNothing(); //undefined

///ways of making functions 
function sum ( a,b){
    return a + b;
}

//Function Exprerssion 
var diff = function (a, b){
    return a - b
};
alert(diff(4,3)) //here it work after cod ehas been executed


//HOISTING IN JAVASCRIPT ,
//Function declarations ae hoisted to the top of the file if when they are below their use before any other code executes,,
// unlikt variable declarations which are an assignable operation 


//Modern JS developers use Function Expressions 


//Arrow Functions
var multiply = (a,b) => a * b; //goal is to return the result of the function body

//more complex
var divide = ( a,b) => {
    if (b === 0){
        throw new Error('b cannot be 0')
    }
    return a/b;
}


//ANonymous functions 
//Function expressions are actually anonymous functions because 
// they are create without a name they are just assigned

//Immediately Invoked Function Expressions 
(function(){

})();  //for encapsulating code 
//this is a closure
//closure helps us maintain the state of a variable/function