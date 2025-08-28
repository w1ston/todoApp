function test(name, callback) {
    try {
        callback();
        console.log(`${name} - PASSED`);
    } catch (error) {
        console.error(`${name} - FAILED: ${error.message}`);
    }
}

function expect(actual) {
    return {
        toBe(expected) {
            if (actual !== expected) {
                throw new Error(`Expected ${expected}, but got ${actual}`);
            }
        }
    };
}

function createTodoState(initialTodos = []) {
    let todos = [...initialTodos];

    return {
        getTodos() { return [...todos]; },

        toggleTodo(id) {
            todos = todos.map(todo =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            );
        },

        addToDo(text) {
            if (text.trim() === '') return;

            const newTodo = {
                id: Date.now() + Math.random(),
                text: text.trim(),
                completed: false
            };

            todos = [...todos, newTodo];
        },

        clearCompleted() {
            todos = todos.filter(todo => !todo.completed);
        },

        filterTodos(filter) {
            return todos.filter(todo => {
                if (filter === 'active') return !todo.completed;
                if (filter === 'completed') return todo.completed;
                return true;
            });
        },

        getItemsLeft() {
            return todos.filter(todo => !todo.completed).length;
        }
    };
}

console.log('Running Todo App Tests...\n');

test('addToDo should add new todo item', () => {
    const state = createTodoState();
    state.addToDo('Test todo');
    const todos = state.getTodos();

    expect(todos.length).toBe(1);
    expect(todos[0].text).toBe('Test todo');
    expect(todos[0].completed).toBe(false);
});

test('addToDo should not add empty todo', () => {
    const state = createTodoState();
    state.addToDo('');
    state.addToDo('   ');
    const todos = state.getTodos();

    expect(todos.length).toBe(0);
});

test('toggleTodo should toggle completed status', () => {
    const state = createTodoState([
        { id: 1, text: 'Test todo', completed: false }
    ]);

    state.toggleTodo(1);
    let todos = state.getTodos();
    expect(todos[0].completed).toBe(true);

    state.toggleTodo(1);
    todos = state.getTodos();
    expect(todos[0].completed).toBe(false);
});

test('clearCompleted should remove completed todos', () => {
    const state = createTodoState([
        { id: 1, text: 'Todo 1', completed: false },
        { id: 2, text: 'Todo 2', completed: true },
        { id: 3, text: 'Todo 3', completed: true }
    ]);

    state.clearCompleted();
    const todos = state.getTodos();

    expect(todos.length).toBe(1);
    expect(todos[0].id).toBe(1);
    expect(todos[0].completed).toBe(false);
});

test('filterTodos should filter correctly', () => {
    const state = createTodoState([
        { id: 1, text: 'Active 1', completed: false },
        { id: 2, text: 'Completed 1', completed: true },
        { id: 3, text: 'Active 2', completed: false }
    ]);

    const allTodos = state.filterTodos('all');
    const activeTodos = state.filterTodos('active');
    const completedTodos = state.filterTodos('completed');

    expect(allTodos.length).toBe(3);
    expect(activeTodos.length).toBe(2);
    expect(completedTodos.length).toBe(1);
});

test('getItemsLeft should count unfinished todos', () => {
    const state = createTodoState([
        { id: 1, text: 'Todo 1', completed: false },
        { id: 2, text: 'Todo 2', completed: true },
        { id: 3, text: 'Todo 3', completed: false }
    ]);

    const itemsLeft = state.getItemsLeft();
    expect(itemsLeft).toBe(2);
});

test('complex: add, toggle, clear', () => {
    const state = createTodoState();

    state.addToDo('First todo');
    state.addToDo('Second todo');
    expect(state.getTodos().length).toBe(2);

    state.getTodos().forEach(todo => {
        state.toggleTodo(todo.id);
    });

    expect(state.getItemsLeft()).toBe(0);

    state.clearCompleted();
    expect(state.getTodos().length).toBe(0);
    expect(state.getItemsLeft()).toBe(0);
});

console.log('All tests completed!');