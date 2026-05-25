const gameStateKey = 'game-state';//ensure we are really using the right key

//new function 
export function clearGameState(){
    return new Promise(function(resolve, reject){
            try {
            localStorage.removeItem(gameStateKey);
            resolve();
        } catch (err) {
            reject(err)
        }
    })
    //localStorage.removeItem(gameStateKey);
}

export function getGameState(){
    return new Promise(function(resolve, reject){ //this gets the state and kickstarts the async stuf
        try {
            const state = JSON.parse(localStorage.getItem(gameStateKey));//where we have local storage,you can replace with session storage
            resolve(state);
        } catch (err){
            reject(err);
        }
    });
    //return localStorage.getItem(gameStateKey);//where we have local storage,you can replace with session storage

    //A promise has threee states 
    //1.Pemnding 
    //2.Resolve the promises when wahtever happens happens, we reolve with the value we were promising 
    //we try and catch at this stage 
    
}

export function saveGameState(stateObj){
    return new Promise(function(resolve, reject){
        try {
            localStorage.setItem(gameStateKey, JSON.stringify(stateObj));
            resolve(); 
        } catch(err) {
            reject(err);
        }
    })
    //return localStorage.setItem(gameStateKey, JSON.stringify(stateObj)); 
};

//A prom,ise does Aynchronous things 