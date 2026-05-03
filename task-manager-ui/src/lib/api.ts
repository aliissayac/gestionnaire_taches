// Shape of a single task's attributes from the JSON:API response
export interface TaskAttributes {
    title: string;
    description: string | null;
    status: 'pending' | 'in_progress' | 'done';
    priority: 'low' | 'medium' | 'high';
    due_date: string | null;
    created_at: string;
}

// Shape of a single member's attributes from the JSON:API response
export interface MemberAttributes {
    name: string;
    email: string;
}

// Generic wrapper for any JSON:API resource
export interface JsonApiResource<T> {
    id: string;
    type: string;
    attributes: T;
    relationships?: Record<string, { data: { id: string; type: string } | { id: string; type: string }[] }>;
}

// Top-level JSON:API response with optional included resources
export interface JsonApiResponse<T> {
    data: JsonApiResource<T>[];
    included?: JsonApiResource<unknown>[];
}

// Read the API URL from the environment variable
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';
// Fetch all tasks with their assigned member included
export async function fetchTasks(): Promise<JsonApiResponse<TaskAttributes>> {
    const res = await fetch(`${API_BASE}/tasks?include=member`, {
        cache: 'no-store',
    });

    if (!res.ok) {
        throw new Error('Failed to fetch tasks');
    }

    return res.json();
}

// Fetch all team members
export async function fetchMembers(): Promise<JsonApiResponse<MemberAttributes>> {
    const res = await fetch(`${API_BASE}/members`, {
        cache: 'no-store',
    });

    if (!res.ok) {
        throw new Error('Failed to fetch members');
    }

    return res.json();
}

// Create a new task by POSTing to the API
export async function createTask(data: {
    title: string;
    description: string;
    member_id: number;
    priority: string;
}): Promise<void> {
    const res = await fetch(`${API_BASE}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/vnd.api+json' },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        throw new Error('Failed to create task');
    }
}