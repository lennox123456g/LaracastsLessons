<?php

//PROPERTY HOOKS ARE USED INSTEAD OF GETTERS AND SETTERS 
//Change visibility back to public 
//when yu define the property, add braces
class User 
{
    public string $email{

         //THESE ARE THE PROPERTY HOOKS
        //add here how we shoul handle getting the email
        get {
            return $this->email; 

        } //You could use arrow syntax 
        //get => $this->email;
        set {//we could accept the email or add value to  filter as below, value accpts anything as the email
            //how we should handle setting the email
            if( ! filter_var($value, FILTER_VALIDATE_EMAIL)){//we are passing a validate email filter
                throw new InvalidArgumentException('Email must be valid');
            }
             
            $this-> email = $value;
        }

    }

    
    public function __construct( string $email)
    {
        $this->email = $email;
    }


}

$user = new User('Lennox@AQB.com'); //instantiating

echo $user->email;
$user-> email = 'example@g.com';


///COnstructor property promotion ,,,we add public string email to constructor and it delete the this bit

//protected is privete to me an any child classes that extend from me 