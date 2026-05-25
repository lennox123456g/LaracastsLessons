<?php

//CONSTRUCTOR PROPERTY PROMOTION 
//we declare visibility directly on the parameter in the constructor

//istatianitng 
class Playlist
{
   

    public function __construct($name, $songs)
    {
        //no need to declare properties manually or even asign it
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

die (var_dump($playlists));
