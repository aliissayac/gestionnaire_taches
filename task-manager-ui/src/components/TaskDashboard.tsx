'use client';

import { useState, useMemo, useEffect } from 'react';
import { JsonApiResponse, TaskAttributes, MemberAttributes } from '@/lib/api';
import TaskCard from './TaskCard';
import CreateTaskForm from './CreateTaskForm';


// Props: the full JSON:API responses for tasks and members
// Custom hook that delays updating a value until the user stops typing
function useDebounce(value: string, delay: number): string {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        // Set a timer to update the debounced value after the delay
        const timer = setTimeout(() => setDebouncedValue(value), delay);
        // Clear the timer if the value changes before the delay expires
        return () => clearTimeout(timer);
    }, [value, delay]);

    return debouncedValue;
}

// Type for the status filter options
type StatusFilter = 'all' | 'pending' | 'in_progress' | 'done';

interface TaskDashboardProps {
    tasks: JsonApiResponse<TaskAttributes>;
    members: JsonApiResponse<MemberAttributes>;
}

export default function TaskDashboard({ tasks, members }: TaskDashboardProps) {
    // Track whether the task creation form is visible
    const [isFormOpen, setIsFormOpen] = useState(false);
    // Track which status filter tab is active
    const [activeFilter, setActiveFilter] = useState<StatusFilter>('all');
    // Track the raw search input from the user
    const [searchQuery, setSearchQuery] = useState('');

    // Debounce the search query by 300ms so filtering doesn't run on every keystroke
    const debouncedSearch = useDebounce(searchQuery, 300);

    // Recompute filtered tasks only when the filter, search, or data changes
    const filteredTasks = useMemo(() => {
        return tasks.data.filter((t) => {
            const matchesStatus = activeFilter === 'all' || t.attributes.status === activeFilter;
            const matchesSearch = t.attributes.title.toLowerCase().includes(debouncedSearch.toLowerCase());
            return matchesStatus && matchesSearch;
        });
    }, [tasks.data, activeFilter, debouncedSearch]);

    // Group tasks into three arrays by status
    const tasksByStatus = {
        pending: filteredTasks.filter((t) => t.attributes.status === 'pending'),
        in_progress: filteredTasks.filter((t) => t.attributes.status === 'in_progress'),
        done: filteredTasks.filter((t) => t.attributes.status === 'done'),
    };
    // Define the filter tab labels and their corresponding status values
    const filterTabs: { label: string; value: StatusFilter }[] = [
        { label: 'All', value: 'all' },
        { label: 'Pending', value: 'pending' },
        { label: 'In Progress', value: 'in_progress' },
        { label: 'Done', value: 'done' },
    ];
    // Look up a task's assigned member name from the included resources
    const getMemberName = (task: (typeof tasks.data)[0]): string => {
        const memberId = task.relationships?.member?.data;
        if (!memberId || Array.isArray(memberId)) return 'Unassigned';
        const member = tasks.included?.find(
            (inc) => inc.id === memberId.id && inc.type === 'members'
        );
        return (member?.attributes as MemberAttributes)?.name || 'Unassigned';
    };

    return (
        <div>
            <button
                onClick={() => setIsFormOpen(!isFormOpen)}
                className="mb-6 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
                {isFormOpen ? 'Cancel' : '+ New Task'}
            </button>

            {isFormOpen && (
                <CreateTaskForm
                    members={members.data}
                    onSuccess={() => {
                        setIsFormOpen(false);
                        window.location.reload();
                    }}
                />
            )}
            {/* Status filter tabs */}
            <div className="flex gap-2 mb-4">
                {filterTabs.map((tab) => (
                    <button
                        key={tab.value}
                        onClick={() => setActiveFilter(tab.value)}
                        className={`px-3 py-1 rounded-full text-sm ${activeFilter === tab.value
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Search bar with debounced input */}
            <input
                type="text"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm mb-6"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <h2 className="text-lg font-semibold text-yellow-700 mb-3">
                        Pending ({tasksByStatus.pending.length})
                    </h2>
                    <div className="space-y-3">
                        {tasksByStatus.pending.map((task) => (
                            <TaskCard key={task.id} task={task} memberName={getMemberName(task)} />
                        ))}
                    </div>
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-blue-700 mb-3">
                        In Progress ({tasksByStatus.in_progress.length})
                    </h2>
                    <div className="space-y-3">
                        {tasksByStatus.in_progress.map((task) => (
                            <TaskCard key={task.id} task={task} memberName={getMemberName(task)} />
                        ))}
                    </div>
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-green-700 mb-3">
                        Done ({tasksByStatus.done.length})
                    </h2>
                    <div className="space-y-3">
                        {tasksByStatus.done.map((task) => (
                            <TaskCard key={task.id} task={task} memberName={getMemberName(task)} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}