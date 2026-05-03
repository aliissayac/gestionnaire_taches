<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Team extends Model
{
    // Allow mass-assignment on the name field
    protected $fillable = ['name'];

    // A team has many members
    public function members(): HasMany
    {
        return $this->hasMany(Member::class);
    }
}