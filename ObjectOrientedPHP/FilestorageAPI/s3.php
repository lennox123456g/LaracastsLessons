<?php

//s3 
$s3Key = '';
$s3Secret = '';
//store a file locally 
//__DIR__ The full directory path of the current PHP file.

$root = __DIR__ . '/storage'; ///Use an absolute path with __DIR__
$file = "one/two/three/test.txt";
$contents = 'Hello World';


//SOME SECURITY
$savePath = "{$root}/{$file}";
mkdir( dirname($savePath), 0777, recursive: true);//recursibe makes any nested folders if they dont exist 
//0777 makes it publicly available 

//file_put_contents($root.'/'.$file, $contents);
file_put_contents($savePath, $contents);
