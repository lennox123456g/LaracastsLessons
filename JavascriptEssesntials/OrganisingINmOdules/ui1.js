// top of ui.js, before the IIFE
let game;

function getBy(cssSelector){
    return document.querySelector(cssSelector);
}
const ui = (function(){
     
    const form = getBy('#settings-form');
    const optionsCustomElement = getBy('#options-custom');
    const optionsModeElement = getBy('#options-mode'); 
    const allowDuplicatesElement = getBy('#allow-duplicates-checkbox');
    const inputGuessElement = getBy('#guess-input');
    const feedbackElement = getBy('#guess-feedback');
    const historyElement = getBy(`#guess-history`);
    const gameAreaElement = getBy('#game-area');

    //click event added here 
    document.addEventListener('click', function(e){
        if (e.target.id === 'submit-guess'){
            
            if (!game) return; //check first
            //document.dispatchEvent( new CustomEvent('ui:submit-guess',{
            //    detail: { guess: ui.getGuess() } //// ✅ now it's an object
            //})) //
            e.target.dispatchEvent( new CustomEvent('ui:submit-guess',{
                bubbles: true, //add this  so it bubbles
                detail: {
                     guess: ui.getGuess(),
                     } //// ✅ now it's an object
            })) // Dispatching the event from the  utton itself, changed document to e.target,,bubble sup to document
            
        //we removed everything that has nothing to do w oth the DOM nad create an event listener below for it 

        } else if(e.target.id === 'end-game'){
            //ui.settings.disabled = false;
            //dispatch anotehr event whenver we end game
            document.dispatchEvent( new Event('ui:end-game', {
                //adding this for bubbling
                bubbles: true,
            }));
        }
    });

    return {

        get selectedGameType(){
            return form.elements.namedItem('game-type-selector').value;
        },

        get allowDuplicateGuesses(){
            return allowDuplicatesElement.checked;
        },

        gameArea:{
            set disabled(value){
                const elements = gameAreaElement.querySelectorAll('input, button');
                for (let ii = 0; ii < elements.length; ii++){
                    elements[ii].disabled = value;
                }
            },
            hide(){
                gameAreaElement.classList.add('hidden');
            },
            show(){
                gameAreaElement.classList.remove('hidden');
            }
        },

        settings: { 
            set disabled(value){
                const elements = form.elements;
                for (let ii = 0; ii < elements.length; ii++){
                    elements[ii].disabled = value;
                }
            }
        },

        getGuess(){ 
            return parseInt(inputGuessElement.value);
        },

        reset(){
            this.resetHistory();
            this.resetGuess();
            this.showFeedback('');
        },

        resetGuess(){
            inputGuessElement.value = '';
            inputGuessElement.focus();
        },

        resetHistory(){
            historyElement.innerHTML = '';
        },

        showFeedback(result){
            feedbackElement.innerHTML = result;
        },

        updateHistory(result){
            historyElement.innerHTML += ` <li>${result}</li>`;
        },

        changeGameType(radioInput){
            const isCustom = radioInput.value === 'options-custom';
            optionsCustomElement.className = isCustom ? 'grid grid-cols-2 gap-3 sm:grid-cols-4' : 'hidden';
            optionsModeElement.className = isCustom ? 'hidden' : 'flex items-center gap-3';
        }
    }
})();