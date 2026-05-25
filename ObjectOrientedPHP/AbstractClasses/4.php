<?php

class User
{

}
abstract class  Achievement 
{
    public function __construct( 
        public string $name, 
        public string $description, 
        public string $icon )
    {

    }
    abstract public function qualifier ( User $user);
    //This is a must method for all sub classes 
    //It also behaves like the interface 
}

class FirstPostAchievement extends Achievement //sub class that inherits from the oarent class
{
    public function qualifier(User $user)
    {
        //TODO:Implement qualifier() mehtid
        
    }
}

class TalkativeAchievement extends Achievement //sub class that inherits from the oarent class
{
    public function qualifier(User $user)
    {
        //user->comments()->count() >= 200;
        
    }
}

$firstPost = new FirstPostAchievement(
    'First post',
    'Granted when you create your first Post.',
    'first-post.svg'
);

echo $firstPost->qualifier( new User) ? 'They qualify' : 'They Do not qualify';
