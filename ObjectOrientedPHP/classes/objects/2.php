<?php

//istatianitng 
class Playlist
{
    public $name;

    //create a method here 
    //its the constructor for the playslist

    public function __construct()
    {
        die('Hello there');
    }
}

//Assigning name at exact point we instatntiate the class
//thi is done through the constructor
$playlist = new Playlist('Depressing 90s');
