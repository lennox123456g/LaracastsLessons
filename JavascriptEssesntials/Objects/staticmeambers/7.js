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

        if  (isNan(num)){//if its nit a number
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
    play() {
            

        const secretNumber = Math.floor(Math.random() * (this.#maxRange - this.#minRange)) + this.#minRange //was var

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
    };


};


//factory function 

//factory  function

///testing to use the get and setter in the factory
const creatGame = function ( { minRange = 1, maxRange= 10, maxAttemps = 3} = {}){ //assign play game to the IIE ..changed from var to const
    get minRange(){ //get keyword ,the property we want
        return minRange;
    },

    set minRange(value){
        minRange = Game.initRangeValues({ 
            value,
            lowerBounds: 0,
            upperBounds: maxRange
        });
    },

    get maxRange(){ //get keyword ,the property we want
        return minRange;
    },

    set maxRange(value){
        maxRange = Game.initRangeValues({ 
            value,
            lowerBounds: minRange,
        });
    },

    get maxAttemps(){ //get keyword ,the property we want
        return maxAttempts;
    },

    set maxAttemps(value){
        maxAttempts = value;
    }

    
    return {
        play( ){
            

            const secretNumber = Math.floor(Math.random() * (maxRange - minRange)) + minRange //was var

            const history = [];

            while ( history.length < maxAttemps){ //when these are put on a breakpoint and secretNumber changed,it changes ,this is a loop hole so change secret number and maxattempts to cost
                var input = prompt('please enter a umber between  1 and 10')  
                var guess = Number(input);

                if (isNaN(guess) ||  guess < minRange || guess > maxRange){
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

        },
        reset(){
            secretNumber = Math.floor(Math.random() * 10) + 1
            history.length = 0; //reseting best way is 0
        }
    };
} //protects all our code form change from outside
() // ← invoke the IIFE here

let easyGame = createGame({maxAttemps: 10});
let hardGame = createGame({maxRange:100 ,maxAttemps:10});
let reallyHardGame = createGame({maxRange:100 ,maxAttemps:5}); 

let easyGame2 = new Game({maxAttemps: 10});
let hardGame2 = new Game({maxRange:100 ,maxAttemps:10});
let reallyHardGame2 = new Game({maxRange:100 ,maxAttemps:5});

alert(easyGame.play === hardGame.play);
alert(easyGame2.play === hardGame2.play);

//Accessor give us ability to do this 
easyGame2.maxAttemps = 1