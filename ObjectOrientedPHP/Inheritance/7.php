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
    public function send()
    {
        echo 'Fire off an email Notification';
    }

}
class OsNotification extends Notification
{ // what email NOtification to have message 
    public function send()
    {
        echo 'Dispatch an OS specific not';
    }

}

$notification = new EmailNotification('Here is my Notification');
$notification->send();