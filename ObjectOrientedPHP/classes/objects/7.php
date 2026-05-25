<?php

//istatianitng 
class Playlist
{
    public $name;
    public $songs;

    //create a method here 
    //its the constructor for the playslist

    public function __construct($name, $songs)
    {
        //now passing the name as a property to hthis object 
        //since its been passed as a paraameter
        $this -> name = $name;
        $this -> songs = $songs;
    }

    //shuffling the ongs using the builtin shuffle function 
    public function shuffle()
    {
        shuffle( $this -> songs);
    }
}

//playlist array we shall push to 
$playlists = [];

//Assigning name at exact point we instatntiate the class
//thi is done through the constructor
$playlists[] = new Playlist('Depressing 90s', [
    'Black in Black',
    'Are you ready',
    'Hells Bells'

]);
$playlists[0] ->shuffle(); //give me the first and shuffle the rest

die (var_dump($playlists));
