<?php
//Implementing the contract 

namespace App;

class LocalStorage implements FileStorage
{
    public function put(string $path, string $content): void
    { //accepts a path and content associated eith the path
        $root = __DIR__ . '/../storage'; ///Use an absolute path with __DIR__
        $savePath = "{$root}/{$path}";
        $contents = 'Hello World';

        if(! is_dir(dirname($savePath))){
            mkdir( dirname($savePath), 0777, recursive: true);//creating folder

        }
        file_put_contents($savePath, $contents); //writing to the folder


    }
}

//LOCAL STORAGE DRIVER