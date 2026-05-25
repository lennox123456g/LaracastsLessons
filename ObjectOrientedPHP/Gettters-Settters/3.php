<?php

class User 
{
    
    public function __construct( public string $email)
    {

    }
}

$user = new User('Lennox@AQB.com'); //instantiating

$user->email = 'gehhehejejejejeje'; //This would be th result
//bUt this is inconsistent since its not of wmail format 

echo $user->email;

///COnstructor property promotion ,,,we add public string email to constructor and it delete the this bit

//protected is privete to me an any child classes that extend from me 