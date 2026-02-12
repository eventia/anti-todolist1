import React from 'react';
import type { FilterType } from '../types';
import { twMerge } from 'tailwind-merge';

interface FilterBarProps {
    currentFilter: FilterType;
    onFilterChange: (filter: FilterType) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({ currentFilter, onFilterChange }) => {
    const filters: { value: FilterType; label: string }[] = [
        { value: 'all', label: '전체' },
        { value: 'active', label: '진행 중' },
        { value: 'completed', label: '완료됨' },
    ];

    return (
        <div className="flex justify-center gap-2 mb-6">
            <div className="flex bg-gray-200/50 p-1 rounded-lg backdrop-blur-sm">
                {filters.map((filter) => (
                    <button
                        key={filter.value}
                        onClick={() => onFilterChange(filter.value)}
                        className={twMerge(
                            "px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200",
                            currentFilter === filter.value
                                ? "bg-white text-gray-900 shadow-sm"
                                : "text-gray-500 hover:text-gray-700"
                        )}
                    >
                        {filter.label}
                    </button>
                ))}
            </div>
        </div>
    );
};
