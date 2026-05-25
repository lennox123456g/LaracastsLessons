<?php

//
class User 
{
    
    public function __construct( private  string $email)
    {

    }

    public function getEmail ()
    {
        //Getter
        return $this->email; //return the value of the propertt
    }

    public function setEmail( string $email)
    {
        //assign the email you give us to the property
        $this-> email = $email;
    }
}

$user = new User('Lennox@AQB.com'); //instantiating

$user->setEmail('gehhehejejejejeje'); //This would be th result
//bUt this is inconsistent since its not of wmail format 

echo $user->getEmail();

///COnstructor property promotion ,,,we add public string email to constructor and it delete the this bit

//protected is privete to me an any child classes that extend from me 