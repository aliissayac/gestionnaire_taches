<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\JsonApi\JsonApiResource;

class TeamResource extends JsonApiResource
{
    // Fields returned in the "attributes" object of each team
    public $attributes = [
        'name',
    ];

    // Related resources: members is a simple reference
    public $relationships = [
        'members',
    ];
}