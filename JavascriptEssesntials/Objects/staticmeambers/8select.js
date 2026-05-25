//Using Seellct 

//UI object
const ui = (function(){

    function getBy(cssSelector){//selec
        return document.querySelector(cssSelector);

    }
    const form = getBy('#settings-form');
    const optionsCustomElement = getBy('#options-custom');
    const optionsModeElement = getBy('#options-mode'); 

    return {

        get selectedGameType (){

            return form.elements.namedItem('game-type-selector').value//elements is a colloection of form, input elements  amd has a method nameItem
        },
        changeGameType(id){
            if ( optionsCustomElement.id === id){
                optionsCustomElement.className = 'inline';
                optionsCustomElement.className = 'hidden';
            } else {
                optionsCustomElement.className = 'hidden';
                optionsCustomElement.className = 'inline';
            }
        }
    }
})()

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
            var input = prompt(`please enter a umber between  ${this.#minRange} and ${this.maxAttemps}`)  
            var guess = Number(input);

            if (input === null){
                break;
            }
            if (isNaN(guess) ||  guess < this.#minRange || guess > this.#maxRange){
                console.log( `${this.#minRange} and ${this.maxAttemps}`);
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

//let easyGame =  new Game({maxAttemps: 10});

//document.getElementById('play-game-button').addEventListener('click', function(){
//    alert("Hello");
//});

//WINDOW OBJECT,every glo al object/variable in js is a window object
//window.addEventListener('load', function(){
//    document.getElementById('play-game-button').addEventListener('click', function(){
 //       alert("Hello");
 //   });
//})//fires whenenver the entire document is loaded

//function to ease dom manipulation instead  of typind doc.getID manually on all
//function getBy(cssSelector){//selec
//    return document.querySelector(cssSelector);
//
//}
//toggling radion 
document.addEventListener('input',function(e){
    //loop to ensure the event listener is not global t o ensure the name is for a trget button
    if(e.target.name !== 'game-type-selector'){
        return;
    }
    
    ui.changeGameType(e.target)
}); //Global event listener //which is not good becasuse any form is fired wih it 



//betterway
document.getElementById('settings-form').addEventListener('submit', function(e){
    e.preventDefault();

    //storing the elements
    //a lot of work by the DOM
    let titleElement = getBy('#input-title');
    let minRangeElement = getBy('#input-min-range');
    let maxRangeElement = getBy('#input-max-range');
    let maxAttemptsElement = getBy('#input-max-attempts');

    let gameLevelElement = getBy('#game-level');

    //e.submitter
    //lets us not which button in the form submitted the form ..it the one that submits

    const submitterName = e.submitter.name;

    if ( submitterName === 'play-game'){
        let title = titleElement.value;//value use to get value from inout elements
        let minRange = minRangeElement.value;
        let maxRange = maxRangeElement.value;
        let maxAttempts = maxAttemptsElement.value;

        if (ui.selesctedGameType === 'option-custom'){
            if ( !title || !minRange || !maxRange || !maxAttempts){
                alert('Please enter all settings');
                return;
            } else {
                let selesctedOption = gameLevelElement.selesctedOption[0];

                //ways to get values for a select. getAttribut/dataset methods
                minRange = selesctedOption.getAttribute('data-min-range'); //we used  adta tattribute ti retiev ethe data
                maxRange = selesctedOption.dataset.maxRange;
                maxAttempts = selesctedOption.dataset.attempts;


            }
        }

        //if (!title|| !minRange ||!maxAttempts || !maxRange ){
        //    alert('please enter all settings');
        //    return;
       // } 
       
       //alert(gameLevelElement.value);

        //let selesctedOption = gameLevelElement.options[gameLevelElement.selectedIndex];
//       let selesctedOption = gameLevelElement.selesctedOption[0];

        //ways to get values for a select. getAttribut/dataset methods
       //minRange = selesctedOption.getAttribute('data-min-range'); //we used  adta tattribute ti retiev ethe data
       //maxRange = selesctedOption.dataset.maxRange;
       //maxAttempts = selesctedOption.dataset.attempts;

       let game = new Game({minRange, maxRange, maxAttemps: maxAttempts});
       game.play();
    } else {
        titleElement.value = '';//value use to get value from inout elements
        minRangeElement.value = '';
        maxRangeElement.value = '';
        maxAttemptsElement.value = '';

        console.clear();
    }
})

//document.getElementById('play-game').addEventListener('click', function(e){ //click even on a button element inside a form
//
//    e.preventDefault(); //now this prevents the buttons default behavior of submitting the form
//    //we put it hear so that te form is not submitting by default,to avoid errors
//
//
    //let title = document.getElementById('input-title').value;//value use to get value from inout elements
    //let minRange = document.getElementById('input-min-range').value;
    //let maxRange = document.getElementById('input-max-range').value;
    //let maxAttempts = document.getElementById('input-max-attempts').value;

   // if (!title|| !minRange ||!maxAttempts || !maxRange ){
    //    alert('please enter all settings');
    //    return;
    //} 
   // let easyGame = new Game({minRange, maxRange, maxAttemps: maxAttempts});
   // easyGame.play();
//}) //here function executes in contextx of object we are setting event listener on

//so function executes in the context of the button

//e is an event object that is the first thing paseed to the event listener at any ooint
//document.getElementById('clear-game').addEventListener('click', function(e) {
 //   e.preventDefault();//since its a button,its default behavior is to submit a form,we avid that

 //   document.getElementById('input-title').value;//value use to get value from inout elements
 //   document.getElementById('input-min-range').value = '';
 //   document.getElementById('input-max-range').value = '';
 //   document.getElementById('input-max-attempts').value = '';
//});

//WAAYS TO WORK WITH RADIO BUTTOMS

//1.TO DO SOMETHING WITH THERADIO BUTTON WHEN YOU CLICK ETC
//2. WORKING WITH THE RADIOS THROUYGH A FORM  SUBMISSION PROCESS
//WHRE WE US THE FORM OBECT WHICH HAS A METHOD TO ACCES THE FORM VALUES 