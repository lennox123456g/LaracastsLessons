//funvtional
//global scope
//Block scope 

(function(){
    var secretNumber = Math.floor(Math.random() * 10) + 1

var maxAttemps = 2;

function plaGame(){ //this wont be accessible globablly anymore,in the next,it changes to return
    for ( var attempts = 1; attempts <= maxAttemps; attempts++){
        var input = prompt('please enter a umber between  1 and 10')  
        var guess = Number(input);

        if (isNaN(guess) ||  guess < 1 || guess > 10){
            console.log("please enter a valid number from 1 and 10");
            continue;//if they type somethig invalid , continiyue the loop
        }
        if  (guess ===secretNumber){
            console.log("congrats You guessed the number")
            var guessed = true;
            break; //tested using th dev tols when the number is got but loop never breaks ,then add this
        } else if ( guess < secretNumber){
            console.log(`${guess} is too low`);
        } else  {
            console.log(`${guess} is too low`);
        }
        var guessMessage = guessed ? 'guessed' : "didn't guess";
    }
    console.log(`Game is over! The number is ${secretNumber}, and you ${guessMessage} in  ${attempts} attempts`)
}

plaGame();

}) //protects all our code form change from outside
