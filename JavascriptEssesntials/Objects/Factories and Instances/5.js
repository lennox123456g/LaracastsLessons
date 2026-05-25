



//factory  function
const creatGame = function ( { minRange = 1, maxRange= 10, maxAttemps = 3} = {}){ //assign play game to the IIE ..changed from var to const

    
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

game.play(); // ← then call the returned function


//cerating multiple game options 
//so we can have a  factory function called creatGame 

let easyGame = createGame({maxAttemps: 10});
let hardGame = createGame({maxRange:100 ,maxAttemps:10});
let reallyHardGame = createGame({maxRange:100 ,maxAttemps:5});



alert(easyGame.play === hardGame)