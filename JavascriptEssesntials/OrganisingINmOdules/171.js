// What CAN LISTEN AND dispatch an event and where does an event go
//EVENT BUBLING ,,it helps set up global event listener
//so instead of writing individual code of a click event on the submit a nd quit, we do it in a gloabkl listener

//we can lsiten any event as long as its an ancestor to the event target because
//all buitl in events bubble up from the target all the way up to the document 

//but custom events dot do that by default ,they strat wehre they are dispatched nad ene dthere

///DETAILS ARE ONLY ALLOWABLE IN CUSTOM ELEMENTS



document.addEventListener('input', function(e){
    if (e.target.name !== 'game-type-selector'){
        return;
    }
    ui.changeGameType(e.target);
});

document.addEventListener('keydown', function(e){
    if (!e.target.closest('#options-custom')){
        return;
    } 
    if (e.target.id.indexOf('title') > -1){
        return;
    }
    
    const allowedKeys = ['ArrowLeft', 'ArrowRight', 'Backspace', 'Delete', 'Tab'];

    if (allowedKeys.includes(e.key) || e.key >= 0 && e.key <= 9){
        return;
    } else {
        e.preventDefault();
    }
});

document.getElementById('settings-form').addEventListener('submit', function(e){
    e.preventDefault();

    let titleElement = getBy('#input-title');
    let minRangeElement = getBy('#input-min-range');
    let maxRangeElement = getBy('#input-max-range');
    let maxAttemptsElement = getBy('#input-max-attempts');
    let gameLevelElement = getBy('#game-level');

    const submitterName = e.submitter.name;
    const allowDuplicateGuesses = ui.allowDuplicateGuesses;

    if (submitterName === 'play-game'){
        let title = titleElement.value;
        let minRange = minRangeElement.value;
        let maxRange = maxRangeElement.value;
        let maxAttempts = maxAttemptsElement.value;

        if (ui.selectedGameType === 'options-custom'){
            if (!title || !minRange || !maxRange || !maxAttempts){
                alert('Please enter all settings');
                return;
            }
        } else {
            let selectedOption = gameLevelElement.options[gameLevelElement.selectedIndex];
            minRange = selectedOption.getAttribute('data-min-range');
            maxRange = selectedOption.dataset.maxRange;
            maxAttempts = selectedOption.dataset.attempts;
        }
         
        ui.gameArea.show();
        ui.reset();
        ui.settings.disabled = true;
        ui.gameArea.disabled = false;

        game = new Game({ minRange, maxRange, maxAttempts, allowDuplicateGuesses });

        //this callbackc code will be turned into an event 
        //game.addOnEnd(function(){
        //    ui.showFeedback('Game is over');
        //    ui.settings.disabled = false;
        //    ui.gameArea.disabled = true;
        //});

        //game.addOnEnd(() => alert('Game Over'));

    } else {
        titleElement.value = '';
        minRangeElement.value = '';
        maxRangeElement.value = '';
        maxAttemptsElement.value = '';
        ui.reset();
        ui.gameArea.hide();
    }
});

//the new Custom Event to handle the gaeover instead of the callback
document.addEventListener('game:over', function(e){

    //added the e event objct  and the scretNumber fro the detail
    const secretNumber = e.detail.secretNumber;
    ui.showFeedback(`Game over ! The secret Number is ${secretNumber}`);
    ui.settings.disabled = false;
    ui.gameArea.disabled = true;
});

//New Event Listener for guesses esp forwat remains

document.addEventListener('game:guess', function(e){
    const { guess, result, remainingAttempts} = e.detail;///giving us access to the data  from the details prop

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
document.addEventListener('ui:submit-guess', function(e){

    const { guess} = e.detail;
        
    //validate the guess
    if (isNaN(guess) || guess < game.minRange || guess > game.maxRange){
        ui.showFeedback(`Please enter a valid number between ${game.minRange} and ${game.maxRange}`);
        ui.resetGuess();
        return;
    }

    //check guess
    game.checkGuess(guess);

    ui.resetGuess();
})

//event Listener for endgame event 
document.addEventListener('ui:end-game', function(){
    ui.settings.disabled = false;
})