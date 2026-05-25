export default class Game { //default game scan be given any game
    #minRange;
    #maxRange;
    #maxAttempts;
    #allowDuplicateGuesses;
    //#onEndCallback = []; //we also get rid of this
    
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

        //if (!this.#allowDuplicateGuesses){
         //   if (this.history.indexOf(guess) > -1){
        //        return 'already tried';
        //    } 
        //}

        //changed to  this just to be straight to teh point
        if (!this.#allowDuplicateGuesses && this.history.indexOf(guess) > -1){  //if we dont allow duplicate and we do ahve a duplicate
            return;
        }

        this.history.push(guess);
        //then cerate some constants
        const isCorrrect  = guess === this.#secretNumber;
        const isLastAttempt =  this.#maxAttempts === this.history.length;
        //we also add this 
        const  result = isCorrrect ? 'correct' : //if it is correct
            guess < this.#secretNumber ? 'too low' : 'too high';


        

        //now we also want to dispatch the guess event 
        //so we add
        document.dispatchEvent( new CustomEvent('game:guess', {
            detail : {
                guess,
                result,
                remainingAttempts:  this.#maxAttempts - this.history.length

            }
        }))



        if ( isCorrrect || isLastAttempt){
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

        //this logic that was showing the feedback gets returned inside the dispatche custom game:guess event
        //if (guess === this.#secretNumber){
        //    return 'correct!';
        //} else if (guess < this.#secretNumber){
        //    return 'too low';
        //} else {
        //    return 'too high';
        //}
    }
}