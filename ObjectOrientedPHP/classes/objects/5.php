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

//playlist array we shall push to 
$playlists = [];

//Assigning name at exact point we instatntiate the class
//thi is done through the constructor
$playlists[] = new Playlist('Depressing 90s');
$playlists[] = new Playlist('Head Bangers');
$playlists[] = new Playlist('Boy Band Favs');
die (var_dump($playlists));
