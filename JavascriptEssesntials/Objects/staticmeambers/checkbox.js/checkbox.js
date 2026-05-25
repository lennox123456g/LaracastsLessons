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
            optionsModeElement.className = isCustom ? 'hidden' : 'grid grid-cols-2 gap-3 sm:grid-cols-4';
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

            //we dd this ui one  because of check box use
            if (ui.allowDuplicateGuesses){
                //This handlesles duplicates 
                if (history.indexOf(guess) > -1){
                    console.log(`You already tried ${guess}, pick a different number`);
                    continue;
                } 
            } //now go add a getterfor this in the ui object

            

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
    ui.changeGameType(e.target);
});

document.getElementById('settings-form').addEventListener('submit', function(e){
    e.preventDefault();

    let titleElement = getBy('#input-title');
    let minRangeElement = getBy('#input-min-range');
    let maxRangeElement = getBy('#input-max-range');
    let maxAttemptsElement = getBy('#input-max-attempts');
    let gameLevelElement = getBy('#game-level');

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

        let game = new Game({minRange, maxRange, maxAttemps: maxAttempts});
        game.play();

    } else {
        titleElement.value = '';
        minRangeElement.value = '';
        maxRangeElement.value = '';
        maxAttemptsElement.value = '';
        console.clear();
    }
});

//1.we can do somethig whenevr we click on the checkbox
//2. Doing something whenever we submit the form ,,we use the checked property to check if it is checked