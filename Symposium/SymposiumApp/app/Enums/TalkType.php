<?php

namespace App\Enums;

enum TalkType: string
{
    case TALK = 'talk';
    case WORKSHOP = 'workshop';
    case KEYNOTE = 'keynote';
}