<?php

//FOR future proofing your API
class ValidateAnswer
{
    protected string $error; //protected

    public function getError(): ?string 
    {//this is the getter 
        return $this->error;
    }
}
//A  geetter works with a protected field 