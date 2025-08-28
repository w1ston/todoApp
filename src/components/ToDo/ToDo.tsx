'use client';

import { useState } from 'react';
import Tables from "@/components/ToDo/tables/Tables";

interface TodoItem {
    id: number;
    text: string;
    completed: boolean;
}

export const ToDo = () => {
    const [todos, setTodos] = useState<TodoItem[]>([]);
    const [newToDoText, setNewToDoText] = useState<string>('');
    const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

    const toggleTodo = (id: number) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const addToDo = (text: string) => {
        if (text.trim() === '') return;

        const newTodo: TodoItem = {
            id: Date.now(),
            text: text.trim(),
            completed: false
        };

        setTodos([...todos, newTodo]);
        setNewToDoText('');
    };

    const clearCompleted = () => {
        setTodos(todos.filter(todo => !todo.completed));
    };

    const itemsLeft = todos.filter(todo => !todo.completed).length;

    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    });

    return (
        <div className="min-w-[250px] min-h-[450px] bg-white rounded-lg shadow-lg p-6">
            <div className="flex mb-4">
                <input
                    type="text"
                    value={newToDoText}
                    onChange={(e) => setNewToDoText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addToDo(newToDoText)}
                    placeholder="What needs to be done?"
                    className="flex-1 p-2 border border-gray-300 rounded-l focus:outline-none focus:ring-2 text-gray-500"
                />
            </div>

            <Tables todos={filteredTodos} toggleTodo={toggleTodo} />

            <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
                <span>{itemsLeft} item{itemsLeft !== 1 ? 's' : ''} left</span>
                <div className="flex space-x-2">
                    <button
                        onClick={() => setFilter('all')}
                        className={filter === 'all' ? 'font-medium text-blue-600' : 'hover:text-gray-700'}
                    >
                        All
                    </button>
                    <button
                        onClick={() => setFilter('active')}
                        className={filter === 'active' ? 'font-medium text-blue-600' : 'hover:text-gray-700'}
                    >
                        Active
                    </button>
                    <button
                        onClick={() => setFilter('completed')}
                        className={filter === 'completed' ? 'font-medium text-blue-600' : 'hover:text-gray-700'}
                    >
                        Completed
                    </button>
                </div>
                <button
                    onClick={clearCompleted}
                    className="hover:text-gray-700"
                >
                    Clear completed
                </button>
            </div>
        </div>
    );
};