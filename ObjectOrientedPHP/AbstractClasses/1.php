<?php

class User
{

}
class Achievement 
{
    public function __construct( 
        public string $name, 
        public string $description, 
        public string $icon )
    {

    }
    public function qualifier ( User $user)
    {//Behavior

    }
}


$firstPost =new Achievement(
    'First post',
    'Granted when you create your first Post.',
    'first-post.svg'
);

die(var_dump($firstPost));

