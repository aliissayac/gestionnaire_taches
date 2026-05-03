import { JsonApiResource, TaskAttributes } from '@/lib/api';

// Props: a single task resource and the resolved member name
interface TaskCardProps {
    task: JsonApiResource<TaskAttributes>;
    memberName: string;
}

export default function TaskCard({ task, memberName }: TaskCardProps) {
    // Map priority values to Tailwind color classes
    const priorityColors = {
        low: 'bg-gray-100 text-gray-700',
        medium: 'bg-yellow-100 text-yellow-700',
        high: 'bg-red-100 text-red-700',
    };

    return (
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
            <h3 className="font-medium text-gray-900 mb-1">{task.attributes.title}</h3>
            {task.attributes.description && (
                <p className="text-sm text-gray-500 mb-2">{task.attributes.description}</p>
            )}
            <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">{memberName}</span>
                <span className={`px-2 py-0.5 rounded-full ${priorityColors[task.attributes.priority]}`}>
                    {task.attributes.priority}
                </span>
            </div>
            {task.attributes.due_date && (
                <p className="text-xs text-gray-400 mt-2">Due: {task.attributes.due_date}</p>
            )}
        </div>
    );
}