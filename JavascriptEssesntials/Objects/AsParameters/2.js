//objects as parameters

//object literal 
let person = {
    firstName: 'John',
    lastName: 'Doe',
    //getFullName: function (){
    //   return `${this.firstName} ${rhis.lastName}`;
    //} //this means this object
    getFullName(){ //method
        return `${this.firstName} ${rhis.lastName}`;
    } //best  way to define methods on objects
};


const game = (function(){ //assign play game to the IIE ..changed from var to const

    //morderen js
    //let obj = {
     //   minRange: 20 , maxRange:30, maxAttemps: 4
    // };

    play (obj) //Morderen Javascript
    
    return {
        play( options = {} /** default value of an empty array */ ){
            if (typeof  options && minRange === 'undefined'){
                options.minRange = 1; //&& is good to check if the options also exists
            }
            if (typeof  options && maxRange === 'undefined'){
                options.maxRange = 10; //&& is good to check if the options also exists
            }
            if (typeof  options && maxAttemps === 'undefined'){
                options.maxAttemps = 3; //&& is good to check if the options also exists
            }

            const minRange = options.minRange;
            const maxRange = options.maxRange;
            const maxAttemps = options.maxAttemps;


            const secretNumber = Math.floor(Math.random() * (maxRange - minRange)) + minRange //was var

            //const makes them block level scoped ,they cant be changed beyond there block or scop like before as it was with cavr
            //since they could be changed through the next function in the browser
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
}) //protects all our code form change from outside
() // ← invoke the IIFE here

game.play(); // ← then call the returned function

///but now it can be set to anything still in the dev tools and it changes ,,
//playGame = function(){};
//when we run playGame(); //doesnt do anything
//so we make it const