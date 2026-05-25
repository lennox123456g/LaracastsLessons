function getBy(cssSelector){
    return document.querySelector(cssSelector);
}

const ui = (function(){
     
    //we acces form elements from the dom and load them in memory using these 
    const form = getBy('#settings-form');
    const optionsCustomElement = getBy('#options-custom');
    const optionsModeElement = getBy('#options-mode'); 
    const allowDuplicatesElement = getBy('#allow-duplicates-checkbox');

    //sevent drivrn ffeedback tarts here 
    const inputGuessElement = getBy('#guess-input');

    //retrieving feedback 
    const feedbackElement = getBy('#guess-feedback');

    //retrieving element with guess-history id
    const historyElement = getBy(`#guess-history`)

    return {

        get selectedGameType(){
            return form.elements.namedItem('game-type-selector').value;
        },

        get allowDuplicateGuesses(){
            return allowDuplicatesElement.checked;
        },

        //settings property
        settings: { 
            set disabled(value){ //with a setter method called disabled
                const elements = form.elements; //we iterate over the elements property
                //elemenst property contais all of the form controls
                //its a collection so we can iterate over it 
                

                //best option for js collection objects
                for (let ii = 0; ii < elements.length; ii++){
                    elements[ii].setAttribute('disable', true);
                    elements[ii].disabled = value;
                
                } //iterates over all  of the form contrls

                //another option but iyt requires changing tio array
                //[...form.elements].forEach(element =>{
                //    element.disabled = value;
                //});
                

                //another option 
                //Array.from( from.elements).forEach( el => {
                //    el.disabled = value;
                //})

                //anotehr option usig prototype
                //Array.prototype.forEach.call(form.elements, el => {
                //    el.disabled = value;
                //})
            }

        },

        getGuess(){ //gettign the guess 
            return parseInt(inputGuessElement.value);//converting the string to number  , we chose parseInt over number
        },
        //resetmethod
        reset(){
            this.resetHistory();
            this.resetGuess();
            //resetting the feedback to be clear as well
            this.showFeedback('');
        },
        //resetGues
        resetGuess(){
            inputGuessElement.value = ''//set the value to an empty strin
            inputGuessElement.focus(); //focuses the input element
        },

        resetHistory(){
            historyElement.innerHTML = ''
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
})()

class Game {
    #minRange; //private
    #maxRange; //private
    #maxAttempts; //private 
    #allowDuplicateGuesses; //we want to pass it to the constructor

    constructor ({ minRange = 1, maxRange = 10, maxAttempts = 3, allowDuplicateGuesses = false} = {}){ 
        this.#minRange = Game.initRangeValues({
            value: minRange, 
            lowerBounds: 0,
            upperBounds: maxRange
        });
        this.#maxRange = Game.initRangeValues({
            value: maxRange,
            lowerBounds: minRange
        });
        this.#maxAttempts = maxAttempts;

        this.#allowDuplicateGuesses = allowDuplicateGuesses;
        this.history = [];

        this.secretNumber = Math.floor(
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

    checkGuess(guess) {

        //we want to pass this to the constructor
        if (!this.#allowDuplicateGuesses){
            if (this.history.indexOf(guess) > -1){
                return 'already tried';
            } 
        }

        this.history.push(guess);

        if (guess === this.secretNumber){
            return 'correct!';
        } else if (guess < this.secretNumber){
            return `too low`;
        } else {
            return `too high`;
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
    
    const allowedKeys = [
        'ArrowLeft', 'ArrowRight', 'Backspace', 'Delete', 'Tab'
    ];

    if (allowedKeys.includes(e.key) || e.key >= 0 && e.key <= 9){
        return;
    } else {
        e.preventDefault();
    }
});

let game;

const gameAreaElement = getBy('#game-area');

document.getElementById('settings-form').addEventListener('submit', function(e){
    e.preventDefault();

    let titleElement = getBy('#input-title');
    let minRangeElement = getBy('#input-min-range');
    let maxRangeElement = getBy('#input-max-range');
    let maxAttemptsElement = getBy('#input-max-attempts');
    let gameLevelElement = getBy('#game-level');

    const submitterName = e.submitter.name;
    const allowDuplicateGuesses = ui.allowDuplicateGuesses; //so then pass it to  the game object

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
         

        //resetting history in th submit event 
        //ui.resetHistory();
        ui.reset();

        //makes all option unclickable  the moment play game is clicked
        ui.settings.disabled = true;  // ADD this line

        game = new Game({ minRange, maxRange, maxAttempts, allowDuplicateGuesses });
        gameAreaElement.classList.remove('hidden', 'bg-gray-900');

    } else {
        titleElement.value = '';
        minRangeElement.value = '';
        maxRangeElement.value = '';
        maxAttemptsElement.value = '';
        //ui.resetHistory();
        ui.reset();

        gameAreaElement.classList.add('hidden');

        
    }
});

document.addEventListener('click', function(e){
    if (e.target.id === 'submit-guess'){
        if (!game) return;

        //get the guess
        const guess = ui.getGuess();

        //validate the guess
        if (isNaN(guess) || guess < game.minRange || guess > game.maxRange){
            ui.showFeedback(`Please enter a valid number between ${game.minRange} and ${game.maxRange}`);
            ui.resetGuess();
            return; //we want to provide message to the ui, so we changed from continue to return;
        }

        //check the guess
        const result = game.checkGuess(guess);

        //povide feedback
        ui.showFeedback(`${guess} is ${result}`);
        
        //showing the history
        ui.updateHistory(`${guess} is ${result}`);

        //clearing the numbers after submit
        ui.resetGuess(); //after reset was calling both restHistory and reset Guess

    } else if(e.target.id === 'end-game'){ //using the quit game to disable the disabled setting on  form elements
        ui.settings.disabled = false
    }
});

//Disabling elements of a form  element by item 
//different ways to disable the elements , prototypes,etc 
//for loop, while loop,etc