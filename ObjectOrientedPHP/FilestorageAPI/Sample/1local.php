<?php

//store a file locally 
//__DIR__ The full directory path of the current PHP file.

$root = __DIR__ . '/storage'; ///Use an absolute path with __DIR__
$file = "test.txt";
$contents = 'Hello World';

file_put_contents($root.'/'.$file, $contents);