<?php

//subscribe is the verb and newsletter is the noun

class User {
    
}
class Newsletter 
{
    public function subscribe( User $user) //means this subscribre method depends on a user in order to function properly 
    {

    }
}

//cerate a new newsletter
$newsletter = new Newsletter();

$newsletter->subscribe(new User);  //newsletter ,subscribe a user 