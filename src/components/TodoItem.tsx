import React from 'react';
import { Check, Trash2 } from 'lucide-react';
import type { Todo } from '../types';
import { twMerge } from 'tailwind-merge';

interface TodoItemProps {
    todo: Todo;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
    return (
        <div
            className={twMerge(
                "group flex items-center justify-between p-4 mb-3 bg-white rounded-xl shadow-sm transition-all duration-300 hover:shadow-md border border-transparent",
                todo.completed && "bg-gray-50 opacity-75"
            )}
        >
            <div className="flex items-center gap-3 flex-1">
                <button
                    onClick={() => onToggle(todo.id)}
                    className={twMerge(
                        "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200",
                        todo.completed
                            ? "bg-blue-500 border-blue-500"
                            : "border-gray-300 hover:border-blue-400"
                    )}
                >
                    {todo.completed && <Check size={14} className="text-white" strokeWidth={3} />}
                </button>
                <span
                    className={twMerge(
                        "text-lg transition-all duration-200",
                        todo.completed ? "text-gray-400 line-through" : "text-gray-800"
                    )}
                >
                    {todo.text}
                </span>
            </div>
            <button
                onClick={() => onDelete(todo.id)}
                className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all duration-200 p-2"
                aria-label="Delete task"
            >
                <Trash2 size={18} />
            </button>
        </div>
    );
};
