<?php

//child class is a type of the Parent classs
//truck is a kind of a vehicle 
//Truck Inherits from Vehicle 

class Vehicle 
{
    //Parent
    public function accelerate()
    {
        echo 'accelerating';
    }

}

class Cart extends Vehicle//means inherits from vehicle
{
    //child 
    //can inherit any of of thextics  defined on vehicle

    public function accelerate() //Cart here is overriding the behavior it inherits from Vehicle
    {//Because we have ovewritten the accelerate method
        echo 'Rolling';
    }
}

(new Cart)->accelerate();