//ADDing an array for history 
//USIG LENGTH OF HISTORY
//WE CHOSE THE WHILE LOOP O CONTROL NOW

//funvtional
//global scope
//Block scope 

const playGame = (function(){ //assign play game to the IIE ..changed from var to const
    const secretNumber = Math.floor(Math.random() * 10) + 1 //was var
    const maxAttemps = 2; //was var

    //const makes them block level scoped ,they cant be changed beyond there block or scop like before as it was with cavr
    //since they could be changed through the next function in the browser
    const history = [];

return function (){
    
    //which chose while because we want the history array to control the next thing
    while ( history.length < maxAttemps){ //when these are put on a breakpoint and secretNumber changed,it changes ,this is a loop hole so change secret number and maxattempts to cost
        var input = prompt('please enter a umber between  1 and 10')  
        var guess = Number(input);

        if (isNaN(guess) ||  guess < 1 || guess > 10){
            console.log("please enter a valid number from 1 and 10");
            continue;//if they type somethig invalid , continiyue the loop
        }
        //checking if user has tried that particular number before
        //if it does exist it will return -1
        if (history.indexOf(guess) > -1){
            continue;
        }

        history.push(guess); //pushing whatever value we got to the end of the array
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
    console.log(`Game is over! The number is ${secretNumber}, and you ${guessMessage} in  ${history.length} attempts`)
    console.log(`Guessed numbers are: ${history.join(',')}`)
}

}) //protects all our code form change from outside
() // ← invoke the IIFE here

playGame() // ← then call the returned function

///but now it can be set to anything still in the dev tools and it changes ,,
//playGame = function(){};
//when we run playGame(); //doesnt do anything
//so we make it const