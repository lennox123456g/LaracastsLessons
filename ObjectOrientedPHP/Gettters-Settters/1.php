<?php

class User 
{
    public string $email ;//property
    public function __construct( string $email)
    {
        $this->email= $email;
    }
}

$user = new User('Lennox@AQB.com'); //instantiating

echo $user->email;