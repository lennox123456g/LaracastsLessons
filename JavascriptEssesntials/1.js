function  helloWorld(){
    alert('Hello, world');
}

function  sum (a, b) {
    return a + b
}

function divide (a, b){
    if ( b == 0){
        throw new Error('cannot divide by 0')
    } else {
        alert('Hello, world');
    }
}

function sayHello (name) {
    message =  'Hello' + 'name'
    alert(message)
}

var globVar = 'Hello' //Global Variable

//can  declare a variable and assign it later
function sayHello (name) {
    var message; //variable declaration 
    message  = 'Hello' + 'name' //variabke assignment
}

//Everything in Javascript can be used as an object 
//ie we can even  call methods on variables
function sayHello (name) {
    var message; //variable declaration 
    message  = 'Hello' + 'name' //variabke assignment

    message.trim(); //object behavior
    message.toUpperCase();
}

//php we use arrow for objects, JS we use .
