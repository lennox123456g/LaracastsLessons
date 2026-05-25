<?php

//subscribe is the verb and newsletter is the noun

//IF YOU ARE USING A SERVICE FROM A COMPANOY TO HANDLE THE NEWSLETTER, THE CODE IS 

class User {
    
}
class Newsletter 
{
    public function subscribe( User $user) //means this subscribre method depends on a user in order to function properly 
    {
        //CODE IS PUT HERE 
        // 1.Interact with CampaignMonitor
        $cm = new CampaignMonitor(); //campaign monitor instance

        //2.register the API key
        $cm->addApiKey('ahageheh');

        //3.may be trying to add users email adress to defaullt email list
        $list = $cm->lists->find('default');

        $list->addToList($user->email);


        //Update the user and mark as subscribed
        $user->update(['subscribed' => true]);

        return true; //to indicate that the user has been subscribed to the newsletter

    }
}

//cerate a new newsletter
$newsletter = new Newsletter();

$newsletter->subscribe(new User);  //newsletter ,subscribe a user 

//HERE NEWSETTER DEPENDS ON USER IN ORDER TO FUNTION PROPERLY 
//bUt Newletter is also coupled/linked to CampaignMonitor