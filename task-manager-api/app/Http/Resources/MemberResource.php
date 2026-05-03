<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\JsonApi\JsonApiResource;

class MemberResource extends JsonApiResource
{
    // Fields returned in the "attributes" object of each member
    public $attributes = [
        'name',
        'email',
    ];

    // Related resources: tasks is a simple reference, team maps to TeamResource
    public $relationships = [
        'tasks',
        'team' => TeamResource::class,
    ];
}