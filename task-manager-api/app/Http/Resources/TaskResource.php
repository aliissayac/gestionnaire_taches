<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\JsonApi\JsonApiResource;

class TaskResource extends JsonApiResource
{
    // Fields returned in the "attributes" object of each task
    public $attributes = [
        'title',
        'description',
        'status',
        'priority',
        'due_date',
        'created_at',
    ];

    // Related resources that can be included via ?include=member
    public $relationships = [
        'member' => MemberResource::class,
    ];
}