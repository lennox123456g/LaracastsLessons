<?php

class User 
{
    
    public function __construct( public string $email)
    {
        //$this->email= $email; deleteed
    }
}

$user = new User('Lennox@AQB.com'); //instantiating

echo $user->email;

///COnstructor property promotion ,,,we add public string email to constructor and it delete the this bit