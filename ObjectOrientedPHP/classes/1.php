<?php
//classes are  blue printrs 
//blue print is Person , implementation is Lenox
//classes vs objects/instances

class Post
{
    //when we create a function inside a class we call it a method
    public function archive(){
        //like a behavior
    }
    public function share(){
        //another behavior
    }

}

//plain old function
//class
//method

//class is the blueprint and  the object is the implementation of the blue print 


//Better way, classes correspond to known and methods to verbs
class Comment
{
    public function respond(){

    }
}

class Notifications 
{

}

class AchievementBadge 
{
    public function Gain (){

    }
}

class Playlist 
{
    //what describes the playlist
   

}

//Properties are like variables of an object

//public means this property is available to the outer world 
//to those who have access to this object 

//A class that has a property 
class Plaaylist
{
    //property
    public $name;
}

//Instatiating the class using new keyword
//but just assigned it to variable playlist
$playlist = new Plaaylist(); //thi is the object/implementation of the class

$playlist-> name = 'Headbangers';