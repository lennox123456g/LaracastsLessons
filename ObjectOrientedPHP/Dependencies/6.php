<?php

//INTERFACE 
//IT IS AN AGREEMENT OR CONTRACT THAT SAYS ,IF YOU WANT ME TO RECOGNISE YOU,
//YOU HAVE TO ADHERE TO THESE TERMS 



class User {
    
}
class Newsletter 
{
    public function __construct( public NewsletterProvider $provider)
    {//because it my have many ojects that need to communicate with the newsletter class
    //we also want  to make it available as  a property

    }
    public function subscribe( User $user ) //means this subscribre method depends on a user in order to function properly 
    { //NewsletterProvider $provider adding it means ,get a any class that conorms to this agreement
        $this->addToList('default',$user->email);
        
        //Update the user and mark as subscribed
        $user->update(['subscribed' => true]);

        return true; //to indicate that the user has been subscribed to the newsletter

    }
}

interface NewsletterProvider {
    //contract,wjetehr you are PostMark/anyone, you hat 
    //to adg=here to addToList

   //tH interface is not the implementation,itsjus the contract/agreement
   public function addToList( string $list, string $email): void;//method
}
class CampaignMonitorProvider implements NewsletterProvider//Implementation of the Interface Newsletter Provider
{
    public function addToList( string $list, string $email): void
    { //these had to be in the paameters in the imethod in the interace for them to be allowe here, even void meaning that no answer, has to be passed down to the implementation
        $cm = new CampaignMonitorAPI(); //campaign monitor instance

        //2.register the API key
        $cm->addApiKey('ahageheh');

        //3.may be trying to add users email adress to defaullt email list
        $list->addToList($email);

        
    }
}

//Another Email provider
class PostMarkProvider implements NewsletterProvider//Implementation of the Interface Newsletter Provider
{
    public function addToList( string $list, string $email): void
    { //these had to be in the paameters in the imethod in the interace for them to be allowe here, even void meaning that no answer, has to be passed down to the implementation
        $cm = new PostMarkAPI('ahageheh'); //campaign monitor instance

        //3.may be trying to add users email adress to defaullt email list
        $list->addToDefaultList($email);

        
    }
}

//cerate a new newsletter
$newsletter = new Newsletter(
    new PostMarkProvider() //now we jsut choose 
);


$newsletter -> subscribe(new User);