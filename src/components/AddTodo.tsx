import React, { useState } from 'react';
import { Plus } from 'lucide-react';

interface AddTodoProps {
    onAdd: (text: string) => void;
}

export const AddTodo: React.FC<AddTodoProps> = ({ onAdd }) => {
    const [text, setText] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            onAdd(text.trim());
            setText('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mb-6 relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Plus className="text-gray-400 group-focus-within:text-blue-500 transition-colors duration-200" size={24} />
            </div>
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="새로운 할 일 추가..."
                className="w-full pl-12 pr-4 py-4 bg-white rounded-xl shadow-sm border-2 border-transparent focus:border-blue-100 focus:ring-4 focus:ring-blue-50 focus:outline-none transition-all duration-200 text-lg placeholder:text-gray-400"
            />
        </form>
    );
};
