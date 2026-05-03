<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Task extends Model
{
    // Allow mass-assignment on these fields
    protected $fillable = ['member_id', 'title', 'description', 'status', 'priority', 'due_date'];

    // A task belongs to one member
    public function member(): BelongsTo
    {
        return $this->belongsTo(Member::class);
    }
}