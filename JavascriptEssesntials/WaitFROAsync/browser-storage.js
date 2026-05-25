const gameStateKey = 'game-state';//ensure we are really using the right key

//new function 
export async function clearGameState(){
    
    localStorage.removeItem(gameStateKey);//localStorage.removeItem(gameStateKey);
}

export async  function getGameState(){ //just mark this as async now

    //accounting  ro promise that results rom async
    return JSON.parse(localStorage.getItem(gameStateKey));//where we have local storage,you can replace with session storage
}

export async  function saveGameState(stateObj){//we put async even though not returning anything
    //accounting ro the promise tha results rom async
    localStorage.setItem(gameStateKey, JSON.stringify(stateObj));
}

//A prom,ise does Aynchronous things 