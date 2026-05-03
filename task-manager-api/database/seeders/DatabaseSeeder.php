<?php

namespace Database\Seeders;

use App\Models\Team;
use App\Models\Member;
use App\Models\Task;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create one team
        $team = Team::create(['name' => 'Engineering']);

        // Create three team members
        $alice = Member::create([
            'team_id' => $team->id,
            'name' => 'Alice Martin',
            'email' => 'alice@example.com',
        ]);

        $bob = Member::create([
            'team_id' => $team->id,
            'name' => 'Bob Dupont',
            'email' => 'bob@example.com',
        ]);

        $sara = Member::create([
            'team_id' => $team->id,
            'name' => 'Sara Benali',
            'email' => 'sara@example.com',
        ]);

        // Create five tasks with different statuses and priorities
        Task::create([
            'member_id' => $alice->id,
            'title' => 'Set up CI/CD pipeline',
            'description' => 'Configure GitHub Actions for automated testing and deployment.',
            'status' => 'in_progress',
            'priority' => 'high',
            'due_date' => now()->addDays(3)->toDateString(),
        ]);

        Task::create([
            'member_id' => $bob->id,
            'title' => 'Design database schema',
            'description' => 'Create ERD and define relationships for the new feature.',
            'status' => 'done',
            'priority' => 'high',
            'due_date' => now()->subDays(1)->toDateString(),
        ]);

        Task::create([
            'member_id' => $sara->id,
            'title' => 'Write API documentation',
            'description' => 'Document all endpoints with request/response examples.',
            'status' => 'pending',
            'priority' => 'medium',
            'due_date' => now()->addDays(7)->toDateString(),
        ]);

        Task::create([
            'member_id' => $alice->id,
            'title' => 'Code review for auth module',
            'description' => 'Review pull request #42 for security best practices.',
            'status' => 'pending',
            'priority' => 'low',
            'due_date' => now()->addDays(2)->toDateString(),
        ]);

        Task::create([
            'member_id' => $bob->id,
            'title' => 'Optimize database queries',
            'description' => 'Add indexes and refactor N+1 queries in the dashboard.',
            'status' => 'in_progress',
            'priority' => 'medium',
            'due_date' => now()->addDays(5)->toDateString(),
        ]);
    }
}