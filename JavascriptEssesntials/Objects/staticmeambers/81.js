class Game {
    //pound sign is for privte properties
    #minRange;//private
    #maxRange;//private
    #maxAttempts; //private

    constructor ({ minRange = 1, maxRange= 10, maxAttemps = 3} = {}){ 

        //to use the privete 
        this.#minRange = Game.initRangeValues({
            value: minRange, 
            lowerBounds:0,
            upperBounds: maxRange
        }); //these are properties public properties
        this.#maxRange = Game.initRangeValues({//Game before . helps us called the ststic method from inside the class
            value: maxRange, //But we always reference static members the same way,whetehr  in or out of the class name of class.sttaic member
            lowerBounds:minRange
        });

        this.#maxAttempts = maxAttemps;
    }
    //The properties are privates
    //we can use accessors to use them
    get minRange(){ //get keyword ,the property we want
        return this.#minRange;
    }

    set minRange(value){
        this.#minRange = Game.initRangeValues({ 
            value,
            lowerBounds: 0,
            upperBounds: this.#maxRange
        });
    }

    get maxRange(){ //get keyword ,the property we want
        return this.#minRange;
    }

    set maxRange(value){
        this.#maxRange = Game.initRangeValues({ 
            value,
            lowerBounds: this.#minRange,
        });
    }

    get maxAttemps(){ //get keyword ,the property we want
        return this.#maxAttempts;
    }

    set maxAttemps(value){
        this.#maxAttempts = value;
    }

    //A method to cretae new rangeValue
    //implementing iinitRangevalues
    static  initRangeValues( {value, lowerBounds, upperBounds= 0} = {}){
        let num = Number(value);

        if  (isNaN(num)){//if its nit a number
            throw {
                message: 'the value must be mumeric'
            };
        }
        if (num < lowerBounds){
            throw {
                message:  `value cannot be less than ${lowerBounds}`
            }
        }
        if (upperBounds && num > upperBounds){ //do we hae upper bound,then check
            throw {
                message: ` value can nott be treater than ${upperBounds}`
            }
        }
    }

    checkGuess(guess) {
        if  (guess === this.secretNumber){
                console.log("congrats You guessed the number")
                return true;
            } else if ( guess < this.secretNumber){
                console.log(`${guess} is too low`);
            } else  {
                console.log(`${guess} is too low`);
        }

        return false;
    }
    play() {
            

        this.secretNumber = Math.floor(
            Math.random() * (this.#maxRange - this.#minRange)) + this.#minRange //was var
        //this keyword is making secretNumber a public property here
        const history = [];

        while ( history.length < this.#maxAttempts){ //when these are put on a breakpoint and secretNumber changed,it changes ,this is a loop hole so change secret number and maxattempts to cost
            var input = prompt('please enter a umber between  1 and 10')  
            var guess = Number(input);

            if (isNaN(guess) ||  guess < this.#minRange || guess > this.#maxRange){
                console.log("please enter a valid number from 1 and 10");
                continue;//if they type somethig invalid , continiyue the loop
            }
            //checking if user has tried that particular number before
            //if it does exist it will return -1
            if (history.indexOf(guess) > -1){
                continue;
            }

            history.push(guess); //pushing whatever value we got to the end of the array
            
            //Rhis is transfered up in checkGuess function
            //if  (guess === this.secretNumber){
            //    console.log("congrats You guessed the number")
            //    var guessed = true;
            //    break; //tested using th dev tols when the number is got but loop never breaks ,then add this
            //} else if ( guess < this.secretNumber){
            //    console.log(`${guess} is too low`);
            //} else  {
            //    console.log(`${guess} is too low`);
            //}
            if ( this.checkGuess(guess)){
                var guessed = true;
                break;
            }

            var guessMessage = guessed ? 'guessed' : "didn't guess";
            
            console.log(`Game is over! The number is ${this.secretNumber}, and you ${guessMessage} in  ${history.length} attempts`)
            console.log(`Guessed numbers are: ${history.join(',')}`)
        };
    }

};

let easyGame =  new Game({maxAttemps: 10});
//easy game is public so we can assign it a valu
easyGame.secretNumber =  5;
//easyGame.checkGuess(7);


//This brings out contextx
//the first object is actually not affected,its just referenced to
const standAloneFunction = easyGame.checkGuess;

const standAloneObject = {
    secretNumber: 7
}

standAloneObject.checkGuss = easyGame.checkGuess;
//functions are objects ,they can be pased around,they are first class citizens in js

//this also create a new function that uis bound to easyAccess object
//const easyGameCheckGuess = easyGame.CheckGuess.bind(easyGame);
//bind helps us create an object bound to the contextx we specify
//Here a new function object that is bound to the easyGa


//CONTEXTX IS IMPORTANT
//EVENTS CODE ALWAYS EXECUTES IN CONTEXT OF WHAT WE MIGHT CHANGE
//AT A POINT IN time