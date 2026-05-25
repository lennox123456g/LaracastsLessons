<?php

//Implementing a Notification 

class Notification 
{
    public function __construct( public string $message)
    {

    }
    public function send ()
    {
        echo 'show pop up flash message';
    }

}

class EmailNotification extends Notification
{ // what email NOtification to have message 

//

}

$notification = new EmailNotification('Here is my Notification');
echo $notification->message;