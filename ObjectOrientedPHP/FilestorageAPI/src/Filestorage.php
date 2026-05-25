<?php

namespace App;

interface FileStorage //contract
{//storing and fetching files
    public function put( string $path, string $content): void;
}