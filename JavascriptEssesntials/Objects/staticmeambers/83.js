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

//to get the h2 element of the game title , we need to access th document
//document is the document object and we shall use an PI called the DOM
//it defines many object on the page but the basic is a node, and everything is a node
//attributes,etc are all nodes

//hime he thinks in terms of Elemnts.content,etc not nodes
//there ae objects that represent the diferent types of element,ie HTMLELement,Element,etc 


//1.to acces the h2 ,element,first note where you can find it in the document
// walk through the document ,Node by Node to find this Element //hareder the easiest is uisng getElement by its id
//document.getElementById('game-title'); //then asign it and gives a us the HTML heading Element Objcet
const gametTitleElement = document.getElementById('game-title');

//Creating ur own listsElement
function createListElement({content}){
    const element = document.createElement('li');
    const textNode =  document.createTextNode(content);

    element.appendChild(textNode)//append make it a child 

    return element;
}

//we can do anything with this element, ie changing the text user innerHTML
gametTitleElement.innerHTML = 'Easy Game' //whatever we put in the '' is what the text returns as

const ruleListElement = document.querySelector('ul'); //quesryselector method helps us to pass a css selector and modifies and element that has that same selector
//and returns the first one that it finds
//ruleListElement.innerHTML = `<li>Min: ${easyGame.minRange}</li>
//                                <li>Max: ${easyGame.maxRange}</li>
//                                <li>Max Attempts: ${easyGame.maxAttemps}</li>`
ruleListElement.appendChild(createListElement(`Min: ${easyGame.minRange}`));
ruleListElement.appendChild(createListElement(`Max: ${easyGame.maxRange}`));
ruleListElement.appendChild(createListElement(`MaxAttempts: ${easyGame.maxAttemps}`));
//Using  anodelist for jultiple 
const headingElements = document.querySelectorAll('h2,h3');

//THREEE WAYS TO GET ELEMENTS IN THE DOCUMENT ABOVE

//DOCUMENT FRAGMENT
//BROWSER MAKES changes onetime
const fragment = document.createDocumentFragment();
rulesListElement.appendChild(fragment);//this is effecient becuas ethen the browser is updated once

//option 2 of updating title instead of using innerHTML
const   titleTextNode = document.createTextNode('Easy Game')                   

//we can also use  replaceCHildren  method
gametTitleElement.replaceChild();