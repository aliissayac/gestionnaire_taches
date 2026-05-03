<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\TaskResource;
use App\Models\Task;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    // GET /api/tasks - return all tasks with their assigned member
    public function index()
    {
        $tasks = Task::with('member')->latest()->get();

        return TaskResource::collection($tasks);
    }

    // POST /api/tasks - validate input and create a new task
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'member_id' => 'required|exists:members,id',
            'status' => 'in:pending,in_progress,done',
            'priority' => 'in:low,medium,high',
            'due_date' => 'nullable|date',
        ]);

        $task = Task::create($validated);
        $task->load('member');

        return new TaskResource($task);
    }
}