<?php

//DTOs

class Playlist 
{
    public function __construct ( public $name, public array $songs) { //we added type array
        //we have instantiated with a name and list of songs
    }
}

$songs = false;
$playlist = new Playlist('90s Movie Soundtracks', $songs);

echo $playlist -> songs[0];