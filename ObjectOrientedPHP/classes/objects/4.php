<?php

//istatianitng 
class Playlist
{
    public $name;

    //create a method here 
    //its the constructor for the playslist

    public function __construct($name)
    {
        //now passing the name as a property to hthis object 
        //since its been passed as a paraameter
        $this -> name = $name;
    }
}

//Assigning name at exact point we instatntiate the class
//thi is done through the constructor
$playlist = new Playlist('Depressing 90s');
die (var_dump($playlist));
