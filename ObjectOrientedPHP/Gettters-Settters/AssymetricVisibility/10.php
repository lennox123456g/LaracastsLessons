<?php


//Assymetric mean snot the same 
//Means accessing visibility will be unique to setting visibility 

//Meaning you can control accessing and setting viibility but this two values dont have to be the same 

class User
{
    private(set) string $email { //private(set) means private for settig 
    //can access it but ccan never set it 
        get => str_replace('@', '(at)' , $this-> email);
    }
    //we could keep the public there as well public private(set)
    //WE removed the setter

    public function __construct( string $email)
    {
        $this->email= $email;
    }

    public function updateEmail( string $email)
    {
        $this-> email = $email;
    }
}

$user = new User('Lennox@AQB.com'); //instantiating

$user-> updateEmail('ahahhahahh');

echo $user->email;