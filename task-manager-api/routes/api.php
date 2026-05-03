<?php

use App\Http\Controllers\Api\TaskController;
use App\Http\Controllers\Api\MemberController;
use Illuminate\Support\Facades\Route;

// Register task routes: GET /api/tasks and POST /api/tasks
Route::apiResource('tasks', TaskController::class)->only(['index', 'store']);

// Register member routes: GET /api/members
Route::apiResource('members', MemberController::class)->only(['index']);