<?php
//for choosing a storage methide depending on either production or development 


//THIS OI A FACTORY
namespace App;

class storage{
    public static function resolve() : FileStorage //this RESolve function is a firm cimolemaentation  firm afiLESTOARAGE
    {
        $storageMethod = $_ENV['FILE_STORAGE'];

        if ( $storageMethod === 'local'){
            return new LocalStorage();
        } else {
            return new S3Storage();
        }
    }
}