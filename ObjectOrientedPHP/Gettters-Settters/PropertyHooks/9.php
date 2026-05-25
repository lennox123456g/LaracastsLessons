<?php


//WE WANT EMAIL ADDRESS TO BE IMMUTABLE


class User
{
    public string $email {
        get => str_replace('@', '(at)' , $this-> email);
    }
    //WE removed the setter

    public function __construct( string $email)
    {
        $this->email= $email;
    }
}

$user = new User('Lennox@AQB.com'); //instantiating

$user-> email = 'aaaaaaadgghg';

echo $user->email;