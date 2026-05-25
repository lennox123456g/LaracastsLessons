<?php

//DTOs

class Playlist 
{
    public function __construct ( public $name, public $songs) {
        //we have instantiated with a name and list of songs
    }
}

$playlist = new Playlist('90s Movie Soundtracks', [
    'My Heart will go on'
]);

echo $playlist -> songs[0];