class Game {
    //pound sign is for privte properties
    #minRange;//private
    #maxRange;//private
    #maxAttempts; //private
    constructor ({ minRange = 1, maxRange= 10, maxAttemps = 3} = {}){ 
        //this.minRange = minRange; //these are properties public properties
        //this.maxRange = maxRange;
        //this.maxAttempts = maxAttemps;

        //to use the privete 
        this.#minRange = minRange; //these are properties public properties
        this.#maxRange = maxRange;
        this.#maxAttempts = maxAttemps;
    };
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
    reset(){
        secretNumber = Math.floor(Math.random() * 10) + 1
        history.length = 0; //reseting best way is 0
    };

};

let easyGame2 = new Game({maxAttemps: 10});
let hardGame2 = new Game({maxRange:100 ,maxAttemps:10});
let reallyHardGame2 = new Game({maxRange:100 ,maxAttemps:5});

alert(easyGame.play === hardGame.play);
alert(easyGame2.play === hardGame2.play);