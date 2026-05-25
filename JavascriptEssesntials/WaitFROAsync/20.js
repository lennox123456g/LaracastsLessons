//we are going to use storage objects 

//1.Either session storage or local storage 


import { ui, init } from "./ui.js";

await init(); //cahnge to implement the await

//all the inbuilt event listeners tha were here were takken to ui.js

//the new Custom Event to handle the gaeover instead of the callback
document.addEventListener('game:over', function(e){

    //added the e event objct  and the scretNumber fro the detail
    const secretNumber = e.detail.secretNumber;


    //storage 
    sessionStorage

    ui.showFeedback(`Game over ! The secret Number is ${secretNumber}`);
    ui.settings.disabled = false;
    ui.gameArea.disabled = true;
});

//New Event Listener for guesses esp forwat remains

document.addEventListener('game:guess', function(e){
    const { guess, result, remainingAttempts} = e.detail;///giving us access to the data  from the details prop

    //JSON SERIALISATION AND DESERIALIZATRION
    //const json = JSON.stringify(e.detail)//array to string
    //console.log(json);

    //deserialization
    //const obj = JSON.parse(json); //string to object

    ui.updateHistory(`${guess} is ${result}`);
    ui.showFeedback(`You have  ${remainingAttempts} remaining Attempts`)


})


//click event listener is taken to the immediately invoked function, its not public now

//document.addEventListener('click', function(e){
//    if (e.target.id === 'submit-guess'){
//        
//        document.dispatchEvent( new CustomEvent('ui:submit-guess',{
//            detail: ui.getGuess(),
//        }))
// //       if (!game) return;
// //   //we removed everything that has nothing to do w oth the DOM nad create an event listener below for it 
//
//    } else if(e.target.id === 'end-game'){
//        //ui.settings.disabled = false;
//        //dispatch anotehr event whenver we end game
//        document.dispatchEvent( new Event('ui:end-game'));
//    }
//});

//our event listener for non dom stuff
document.addEventListener('ui:submit-guess', async function(e){

    const { guess, game} = e.detail;
        
    //validate the guess
    if (isNaN(guess) || guess < game.minRange || guess > game.maxRange){
        ui.showFeedback(`Please enter a valid number between ${game.minRange} and ${game.maxRange}`);
        ui.resetGuess();
        return;
    }

    //check guess
    await game.checkGuess(guess);

    ui.resetGuess();
})

//event Listener for endgame event 
document.addEventListener('ui:end-game', function(){
    ui.settings.disabled = false;
    
})