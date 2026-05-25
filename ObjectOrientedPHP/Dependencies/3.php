<?php

//subscribe is the verb and newsletter is the noun

//IF YOU ARE USING A SERVICE FROM A COMPANOY TO HANDLE THE NEWSLETTER, THE CODE IS 

class User {
    
}
class Newsletter 
{
    public function subscribe( User $user) //means this subscribre method depends on a user in order to function properly 
    {
        $cm = new CampaignMonitor();

        $cm->update('default',$user->email);
        
        //Update the user and mark as subscribed
        $user->update(['subscribed' => true]);

        return true; //to indicate that the user has been subscribed to the newsletter

    }
}
class CampaignMonitor
{
    public function addToList( string $list, string $email)
    {
        $cm = new CampaignMonitorAPI(); //campaign monitor instance

        //2.register the API key
        $cm->addApiKey('ahageheh');

        //3.may be trying to add users email adress to defaullt email list
        $list->addToList($email);

        
    }
}

//cerate a new newsletter
$newsletter = new Newsletter();

$newsletter->subscribe(new User);  //newsletter ,subscribe a user 

