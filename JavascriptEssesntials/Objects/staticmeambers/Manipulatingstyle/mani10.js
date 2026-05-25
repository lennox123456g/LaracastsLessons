function getBy(cssSelector){
    return document.querySelector(cssSelector);
}

const ui = (function(){

    const form = getBy('#settings-form');
    const optionsCustomElement = getBy('#options-custom');
    const optionsModeElement = getBy('#options-mode'); 

    //added for check box use
    const allowDuplicatesElement = getBy('#allow-duplicates-checkbox'); //we add this

    return {

        get selectedGameType(){
            return form.elements.namedItem('game-type-selector').value;
        },

        //added for checkbox use
        get allowDuplicateGuesses(){
            return allowDuplicatesElement.checked;
        },

        changeGameType(radioInput){
            const isCustom = radioInput.value === 'options-custom';
            optionsCustomElement.className = isCustom ? 'grid grid-cols-2 gap-3 sm:grid-cols-4' : 'hidden';
            optionsModeElement.className = isCustom ? 'hidden' : 'flex items-center gap-3';
        }
    }
})()

class Game {
    #minRange;
    #maxRange;
    #maxAttempts;

    constructor ({ minRange = 1, maxRange = 10, maxAttemps = 3} = {}){ 
        this.#minRange = Game.initRangeValues({
            value: minRange, 
            lowerBounds: 0,
            upperBounds: maxRange
        });
        this.#maxRange = Game.initRangeValues({
            value: maxRange,
            lowerBounds: minRange
        });
        this.#maxAttempts = maxAttemps;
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

    get maxAttemps(){
        return this.#maxAttempts;
    }
    set maxAttemps(value){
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
        if (guess === this.secretNumber){
            console.log("Congrats! You guessed the number!");
            return true;
        } else if (guess < this.secretNumber){
            console.log(`${guess} is too low`);
        } else {
            console.log(`${guess} is too high`);
        }
        return false;
    }

    play() {
        this.secretNumber = Math.floor(
            Math.random() * (this.#maxRange - this.#minRange)) + this.#minRange;

        const history = [];

        while (history.length < this.#maxAttempts){
            var input = prompt(`Please enter a number between ${this.#minRange} and ${this.#maxRange}`);
            var guess = Number(input);

            if (input === null){
                break;
            }
            if (isNaN(guess) || guess < this.#minRange || guess > this.#maxRange){
                console.log(`Please enter a valid number between ${this.#minRange} and ${this.#maxRange}`);
                continue;
            }

            //we add this ui one because of check box use
            //only block duplicates when NOT checked
            if (!ui.allowDuplicateGuesses){
                //This handles duplicates 
                if (history.indexOf(guess) > -1){
                    console.log(`You already tried ${guess}, pick a different number`);
                    continue;
                } 
            } //now go add a getter for this in the ui object

            history.push(guess);

            if (this.checkGuess(guess)){
                var guessed = true;
                break;
            }
        }

        var guessMessage = guessed ? 'guessed' : "didn't guess";
        console.log(`Game over! The number was ${this.secretNumber}, and you ${guessMessage} in ${history.length} attempts`);
        console.log(`Guessed numbers: ${history.join(', ')}`);
    }
}

document.addEventListener('input', function(e){
    if (e.target.name !== 'game-type-selector'){
        return;
    }
    //fixed: pass e.target not e.target.value
    ui.changeGameType(e.target);
});

//AS A RESULT OF FILTERING and allowing other keys to be used 
document.addEventListener('keydown', function(e){
    //fixed: use closest() instead of parentNode.id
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
    console.log(e.key);
});

document.getElementById('settings-form').addEventListener('submit', function(e){
    e.preventDefault();

    let titleElement = getBy('#input-title');
    let minRangeElement = getBy('#input-min-range');
    let maxRangeElement = getBy('#input-max-range');
    let maxAttemptsElement = getBy('#input-max-attempts');
    let gameLevelElement = getBy('#game-level');

    //e.submitter
    //lets us know which button in the form submitted the form - it's the one that submits
    const submitterName = e.submitter.name;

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
        
        gameAreaElement = getBy('#game-area'); //get element with a game area id
        //gameAreaElement.className= 'w-full p-6 bg-gray-900 mt-6' an option but ot he best
        //style method is a better option
        //gameAreaElement.style.display = 'block';
        
        //want the bg-color to be white
        //gameAreaElement.style.backgroundColor = 'white';

        //we can use classList property that removes any classes
        //ehre we want to remove hidden class
        //gameAreaElement.classList.remove('hidden');

        //we can also call toggle to toggle the class on and off
        //gameAreaElement.classList.toggle('hidden')  //but toggle works with one class at a time

        //we want to and and remove th bg class
        gameAreaElement.classList.remove('hidden', 'bg-gray-900');

        //let game = new Game({minRange, maxRange, maxAttemps: maxAttempts});
        //game.play();

    } else {
        titleElement.value = '';
        minRangeElement.value = '';
        maxRangeElement.value = '';
        maxAttemptsElement.value = '';
        console.clear();
        
        //changing the scss using stykle object
        //gameAreaElement.style.display = '';

        //adding the classList bit
        //gameAreaElement.classList.add('hidden');//use w he add method
        //gameAreaElement.classList.toggle('hidden');
        gameAreaElement.classList.add('hidden', 'bg-gray-900');

    }
});

//1.we can do something whenever we click on the checkbox
//2. Doing something whenever we submit the form, we use the checked property to check if it is checked

// 3 OPTIONS TO CHANGE AN ELEMENT STYLE 
//1.Ue className property 
//2.Use style object for style propertie manipulatio 
//3. Use ClassList properrty