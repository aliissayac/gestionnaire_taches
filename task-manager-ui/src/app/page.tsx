import { fetchTasks, fetchMembers } from '@/lib/api';
import TaskDashboard from '@/components/TaskDashboard';

// Async Server Component - fetches data on the server before rendering
export default async function Home() {
  // Fetch tasks and members in parallel for faster loading
  const [tasksResponse, membersResponse] = await Promise.all([
    fetchTasks(),
    fetchMembers(),
  ]);

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Team Task Manager</h1>
        <p className="text-gray-600 mb-8">Manage and track your team&apos;s tasks in one place.</p>
        <TaskDashboard tasks={tasksResponse} members={membersResponse} />
      </div>
    </main>
  );
}
