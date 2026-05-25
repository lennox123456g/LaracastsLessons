
//adding functionality of secret Number after failure
function getBy(cssSelector){
    return document.querySelector(cssSelector);
}

const ui = (function(){
     
    const form = getBy('#settings-form');
    const optionsCustomElement = getBy('#options-custom');
    const optionsModeElement = getBy('#options-mode'); 
    const allowDuplicatesElement = getBy('#allow-duplicates-checkbox');
    const inputGuessElement = getBy('#guess-input');
    const feedbackElement = getBy('#guess-feedback');
    const historyElement = getBy(`#guess-history`);
    const gameAreaElement = getBy('#game-area');

    return {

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
})();

class Game {
    #minRange;
    #maxRange;
    #maxAttempts;
    #allowDuplicateGuesses;
    #onEndCallback = []; //we also get rid of this
    
    //we define secretNuber as well
    #secretNumber; //then go change whenever it is ued

    constructor ({ minRange = 1, maxRange = 5, maxAttempts = 3, allowDuplicateGuesses = false} = {}){ 
        this.#minRange = Game.initRangeValues({
            value: minRange, 
            lowerBounds: 0,
            upperBounds: maxRange
        });
        this.#maxRange = Game.initRangeValues({
            value: maxRange,
            lowerBounds: minRange
        });
        this.#maxAttempts = parseInt(maxAttempts);
        this.#allowDuplicateGuesses = allowDuplicateGuesses;
        this.history = [];
        this.#secretNumber = Math.floor(
            Math.random() * (this.#maxRange - this.#minRange)) + this.#minRange;
    }

    get minRange(){
        return this.#minRange;
    }
    set minRange(value){
        this.#minRange = Game.initRangeValues({ 
            value,
            lowerBounds: 0,
            upperBounds: this.#maxRange
        });
    }

    get maxRange(){
        return this.#maxRange;
    }
    set maxRange(value){
        this.#maxRange = Game.initRangeValues({ 
            value,
            lowerBounds: this.#minRange,
        });
    }

    get maxAttempts(){
        return this.#maxAttempts;
    }
    set maxAttempts(value){
        this.#maxAttempts = value;
    }

    static initRangeValues({value, lowerBounds, upperBounds = 0} = {}){
        let num = Number(value);

        if (isNaN(num)){
            throw { message: 'the value must be numeric' };
        }
        if (num < lowerBounds){
            throw { message: `value cannot be less than ${lowerBounds}` };
        }
        if (upperBounds && num > upperBounds){
            throw { message: `value cannot be greater than ${upperBounds}` };
        }

        return num;
    }
     
    //we dont need this anymore
    //addOnEnd(fn){
    //    this.#onEndCallback.push(fn);
    //}

    checkGuess(guess) {
        if (this.#maxAttempts === this.history.length){
            return;
        }

        if (!this.#allowDuplicateGuesses){
            if (this.history.indexOf(guess) > -1){
                return 'already tried';
            } 
        }

        this.history.push(guess);

        if (guess === this.#secretNumber || this.#maxAttempts === this.history.length){
            //this is removed as well
            //this.#onEndCallback.forEach(fn => {
            //    if (typeof fn === 'function'){
            //        fn();
            //    }
            //});

            //all we have to do is dispatch an event  //we want to dispatch a customEvent not just a normal event 
            document.dispatchEvent(new CustomEvent('game:over',{
                //because then we can include an object that contains info abut the event
                detail: { //for a customEven our  own event object ust have a detail property
                    secretNumber:  this.#secretNumber
                }
            })); //this executes for every listener set up for the gameove revent
        }

        if (guess === this.#secretNumber){
            return 'correct!';
        } else if (guess < this.#secretNumber){
            return 'too low';
        } else {
            return 'too high';
        }
    }
}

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

let game;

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

        game.addOnEnd(() => alert('Game Over'));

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
})

document.addEventListener('click', function(e){
    if (e.target.id === 'submit-guess'){
        if (!game) return;

        const guess = ui.getGuess();

        if (isNaN(guess) || guess < game.minRange || guess > game.maxRange){
            ui.showFeedback(`Please enter a valid number between ${game.minRange} and ${game.maxRange}`);
            ui.resetGuess();
            return;
        }

        const result = game.checkGuess(guess);
        ui.updateHistory(`${guess} is ${result}`);
        ui.resetGuess();

    } else if(e.target.id === 'end-game'){
        ui.settings.disabled = false;
    }
});