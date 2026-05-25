<?php

//DTOs

class Playlist 
{
    /**
     * Summary of __construct
     * @param mixed $name
     * @param Song[] $songs  //Song is an array of songs
     */
    public function __construct ( public $name, public array $songs) {
        //we have instantiated with a name and list of songs
    }
     

    
}
class song 
{
    //Data Transfer Object- basically a wrapper for a camp of data 
    //It an object full of data that we use to pass around 
    //Add behavior to song class
    //
    public function __construct( public string $name, public string $artist){

    }
}

$songs = [
    new Song('Here we go', 'Celine Dion'),
    false,
    'hegega',
    null
];
$playlist = new Playlist('90s Movie Soundtracks', $songs);

foreach ( $playlist->songs as $song){
    echo $song->artist;
}