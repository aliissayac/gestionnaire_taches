<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Member extends Model
{
    // Allow mass-assignment on these fields
    protected $fillable = ['team_id', 'name', 'email'];

    // A member belongs to one team
    public function team(): BelongsTo
    {
        return $this->belongsTo(Team::class);
    }

    // A member has many tasks assigned to them
    public function tasks(): HasMany
    {
        return $this->hasMany(Task::class);
    }
}