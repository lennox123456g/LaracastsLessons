//ADDING ASYNCHRONOUS JS

import Game from  './game.js'; 
// top of ui.js, before the IIFE

let game;  // ← should be this, NOT "new Game

function getBy(cssSelector){
    return document.querySelector(cssSelector);
}
//const ui = (function(){ we nolonger need th IIE
     
const form = getBy('#settings-form');
const optionsCustomElement = getBy('#options-custom');
const optionsModeElement = getBy('#options-mode'); 
const allowDuplicatesElement = getBy('#allow-duplicates-checkbox');
const inputGuessElement = getBy('#guess-input');
const feedbackElement = getBy('#guess-feedback');
const historyElement = getBy(`#guess-history`);
const gameAreaElement = getBy('#game-area');


export const ui =  { //this was a return

    get selectedGameType(){
        return form.elements.namedItem('game-type-selector').value;
    },

    get allowDuplicateGuesses(){
        return allowDuplicatesElement.checked;
    },

    gameArea:{
        set disabled(value){
            const elements = gameAreaElement.querySelectorAll('input, button');
            for (let ii = 0; ii < elements.length; ii++){
                elements[ii].disabled = value;
            }
        },
        hide(){
            gameAreaElement.classList.add('hidden');
        },
        show(){
            gameAreaElement.classList.remove('hidden');
        }
    },

    settings: { 
        set disabled(value){
            const elements = form.elements;
            for (let ii = 0; ii < elements.length; ii++){
                elements[ii].disabled = value;
            }
        }
    },

    getGuess(){ 
        return parseInt(inputGuessElement.value);
    },

    reset(){
        this.resetHistory();
        this.resetGuess();
        this.showFeedback('');
    },

    resetGuess(){
        inputGuessElement.value = '';
        inputGuessElement.focus();
    },

    resetHistory(){
        historyElement.innerHTML = '';
    },

    showFeedback(result){
        feedbackElement.innerHTML = result;
    },

    updateHistory(result){
        historyElement.innerHTML += ` <li>${result}</li>`;
    },

    changeGameType(radioInput){
        const isCustom = radioInput.value === 'options-custom';
        optionsCustomElement.className = isCustom ? 'grid grid-cols-2 gap-3 sm:grid-cols-4' : 'hidden';
        optionsModeElement.className = isCustom ? 'hidden' : 'flex items-center gap-3';
    }
}

//we just added async keyword to init fucntion since we want to ue a wait
export async function init(){ //created to handle event listeneres 

    //ASYNCHRONOUS JS
    const savedGame = await Game.loadSavedGame()  //otherr things will be available to execute if this hasnt come in yet
    //we can aonly used await inside an asynchronous function  
    //using the promise

    // Marking a function with async akes it automatically return a promise

    if (savedGame){ //if we dont have a saved game, do noything
        //i we have a saved game,ask
        if (confirm('Do you want to continue the saved Game ?')) {// a confirm function is built into the browser
        //and allowas us to provide a message and give a response back from the user

            //game = Game.loadSavedGame(); //using the game object and loading the savedGame
            game = savedGame;
            //we need  to prepare the ui , show the game rea
            ui.gameArea.show();
            ui.gameArea.disabled = false
            ui.settings.disabled = true;

            //session storgae implementsation
            //make sure corresponds
            game.history.forEach(value => ui.updateHistory(value));

        }
    }

    // we  apply storage since init is what initiaises the game 

    ////check if we have a saved game and if the uer wans to continue with it 
    //if (Game.hasSavedGame()){
    //    
    //}

    //click event added here 
    document.addEventListener('click', function(e){
        if (e.target.id === 'submit-guess'){
            
            if (!game) return; //check first
            //document.dispatchEvent( new CustomEvent('ui:submit-guess',{
            //    detail: { guess: ui.getGuess() } //// ✅ now it's an object
            //})) //
            e.target.dispatchEvent( new CustomEvent('ui:submit-guess',{
                bubbles: true, //add this  so it bubbles
                detail: {
                        guess: ui.getGuess(),
                        game
                        } //// ✅ now it's an object
            })) // Dispatching the event from the  utton itself, changed document to e.target,,bubble sup to document
            
        //we removed everything that has nothing to do w oth the DOM nad create an event listener below for it 

        } else if(e.target.id === 'end-game'){
            //ui.settings.disabled = false;
            //dispatch anotehr event whenver we end game
            document.dispatchEvent( new Event('ui:end-game', {
                //adding this for bubbling
                bubbles: true,
            }));
        }
    });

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

} // ← init() closes here, after ALL event listeners