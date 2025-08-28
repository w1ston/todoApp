interface TodoItem {
    id: number;
    text: string;
    completed: boolean;
}

interface TablesProps {
    todos: TodoItem[];
    toggleTodo: (id: number) => void;
}

export default function Tables({ todos, toggleTodo }: TablesProps) {
    return (
        <div className="flex flex-col w-full">
            {todos.map((todo) => (
                <div key={todo.id} className="flex flex-row items-center gap-5 border-2 border-gray-200 w-full h-[50px] text-gray-700">
                    <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleTodo(todo.id)}
                        className="h-5 w-5 text-blue-500 rounded focus:ring-gray-500"
                    />
                    <p className={todo.completed ? 'line-through text-gray-400' : ''}>
                        {todo.text}
                    </p>
                </div>
            ))}
        </div>
    );
}