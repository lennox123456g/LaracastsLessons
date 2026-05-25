<?php

//Implementing a Notification 

class Notification 
{
    public function send ()
    {
        echo 'show pop up flash message';
    }

}

$notification = new Notification();
$notification->send();