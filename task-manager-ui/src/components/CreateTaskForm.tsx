'use client';

import { useState } from 'react';
import { createTask, JsonApiResource, MemberAttributes } from '@/lib/api';

// Props: list of members for the dropdown, callback for successful creation
interface CreateTaskFormProps {
    members: JsonApiResource<MemberAttributes>[];
    onSuccess: () => void;
}

export default function CreateTaskForm({ members, onSuccess }: CreateTaskFormProps) {
    // Controlled state for each form field
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [memberId, setMemberId] = useState('');
    const [priority, setPriority] = useState('medium');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Send the new task to the Laravel API
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await createTask({
                title,
                description,
                member_id: Number(memberId),
                priority,
            });
            onSuccess();
        } catch {
            alert('Failed to create task. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Form UI added below
    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 mb-6">
            <h3 className="text-lg font-semibold mb-4">Create New Task</h3>
            {/* Two-column grid for form fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Assign To</label>
                    {/* Dropdown populated from the members prop */}
                    <select
                        value={memberId}
                        onChange={(e) => setMemberId(e.target.value)}
                        required
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                    >
                        <option value="">Select a member</option>
                        {members.map((member) => (
                            <option key={member.id} value={member.id}>
                                {member.attributes.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                    >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <input
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                    />
                </div>
            </div>
            {/* Submit button with loading state */}
            <button
                type="submit"
                disabled={isSubmitting}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
                {isSubmitting ? 'Creating...' : 'Create Task'}
            </button>
        </form>
    );
}
