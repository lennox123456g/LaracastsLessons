<?php

//can be signed by any number of parties 

//uSING INTERFACES AS FEATURE CHECKS /feature filters

//
interface canBeLiked
{
    public function like();
    public function isLiked();
}

class Comment  implements canBeLiked
{
    public function like ()
    {
        echo 'Like the Post';
    }


    public function isLiked()
    {
        return true;
    }
}

class Post implements canBeLiked
{
    public function like ()
    {
        echo 'Like the Post';
    }


    public function isLiked()
    {
        return true;
    }
}

class Thread implements canBeLiked
{
    public function like ()
    {
        echo 'Like the thread';
    }


    public function isLiked()
    {
        return false;
    }
}
class PerformLike 
{
    public function handle (canBeLiked $model)
    {
        if ($model->isLiked()){
            return;
        }

        $model->like();

    }
}

echo (new PerformLike())->handle(new Thread());
