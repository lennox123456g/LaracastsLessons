<?php
//fo instantiating the storage for s3 and local storge 

require 'vendor/autoload.php';

use App\FileStorage;
use App\S3Storage;

$storage = new S3Storage();
$storage->put('file.txt','Hello world!');

echo 'Done!';
