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
    { //Behavior
        return true ;//mean everyone qualifies 
    }
}

class FirstPostAchievement extends Achievement //sub class that inherits from the oarent class
{
    public function qualifier(User $user)
    {
        //$user->posts()->count() > 0
        return true;
    }
}

$firstPost = new FirstPostAchievement(
    'First post',
    'Granted when you create your first Post.',
    'first-post.svg'
);

echo $firstPost->qualifier( new User) ? 'They qualify' : 'They Do not qualify';
