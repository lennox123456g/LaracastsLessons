<?php

//FOR future proofing your API
class Example
{
    protected string $email; //protected

    public function getEmail(): ?string 
    {//this is the getter 

    //replace @ with at
        return $this->email;
    }
}

$ex = new Example();

$ex->email;

//GETTERS ALLOW FOR MOR MORE/GREATER CONTROL
//OPP for validation
//Backward compatibility  i.e we can make changes without breaking everyones code

//Public properties tie you to a specific implementation while gettterrs give you a stable interface that can evolve over time