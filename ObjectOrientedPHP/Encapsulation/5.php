<?php

//Encapsulation is to enclose with in a capsule

//Enclose  is to hide, to conceal
//the capsule is the container
//So basincally hiding something from the utside world 

//IN programming its the restriction of ACCESS TO AN OBJECTS INTERNALS 

class Person 
{
    public function __construct(public string $name)
    {

    }
    public function job()
    {

    }
    public function favoriteTeam()
    {
        //exposing this to outside world
    }

    protected function ThingsThatKeepUpAtNight()
    {//Added private
        //encapsulates these from the world 
        return 'Bob is afraid of  dying ';
    }
}
$bob = new Person('Bob');

var_dump($bob->ThingsThatKeepUpAtNight());//ut then this allows us to see it 

//Here Bob is exposing his name to the world 