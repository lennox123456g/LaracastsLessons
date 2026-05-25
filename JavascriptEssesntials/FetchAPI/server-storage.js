
//new function 
export async function clearGameState(){

}

export async  function getGameState(){ //just mark this as async now
    //params objects takes on whatever object we suppply and passes it into a queray string which we add to the url
    const params =  new URLSearchParams({
        minRange: 1,
        maxRange: 10,
        maxAttempts: 5,
        allowDuplicateGuess: false,
        secretNumber: 7
    }) //then we include it in our response

    const response = await fetch(`get.php? ${params}`,{
        headers: {
            'Accept': 'application.json',//way to tell server that we need json
            //'Authoriastion' : '' //wehre we put beare token if we are to work with an API
        }
    });

    if (!response.ok){
        throw new Error( "Response wasn't ok" );
    }

    //using the response i its okay, so we work with its bode using some methods

    //const  body = await response.text(); //returns body as text that can be changed to json late t an  or blob if we wanted to
    //const  body = await response.json(); //response rom the servee
    return await response.json();
}

export async  function saveGameState(stateObj){//we put async even though not returning anything
}

 