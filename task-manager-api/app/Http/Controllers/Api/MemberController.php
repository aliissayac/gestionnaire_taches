<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\MemberResource;
use App\Models\Member;

class MemberController extends Controller
{
    // GET /api/members - return all members with their team
    public function index()
    {
        $members = Member::with('team')->get();

        return MemberResource::collection($members);
    }
}