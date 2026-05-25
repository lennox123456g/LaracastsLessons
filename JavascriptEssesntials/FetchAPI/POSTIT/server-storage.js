const jsonContentType = 'application/json';

async function getJson(url){
    const response = await fetch(url,{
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

async function sendFormData({
    minRange, maxRange, maxAttempts,
    secretNumber, allowDuplicateGuesses,history

}){
    //build an object we are going to send as formData
    const formData = new formData();

    formData.append('minRange', minRange);
    formData.append('maxRange', maxRange);
    formData.append('maxAttempts', maxAttempts);
    formData.append('secretNumber', secretNumber);
    formData.append('allowDuplicateGuesses', allowDuplicateGuesses);
    
    //get the data
    history.forEach(element => {
        formData.append('history[], element');
        
    });

}

async function sendJson(stateObj){
    //send this data to the sever
    await fetch('save.php',{
        header:  {
            'content-Type': jsonContentType,//specifying the content type
            'Accept': jsonContentType
        },
        method: 'POST',
        //body: formData
        body: JSON.stringify(stateObj)
    });

}
//sendng postrequest
//specify url. content typoe then supplyt the body o the request


//new function 
export async function clearGameState(){
    return await getJson('clear.php');

}

export async  function getGameState(){ //just mark this as async now
    //params objects takes on whatever object we suppply and passes it into a queray string which we add to the url
    return await getJson('get.php');

}

export async  function saveGameState(stateObj){//we put async even though not returning anything
    //await sendFormData(stateObj);
    await sendJson(stateObj);
}

 