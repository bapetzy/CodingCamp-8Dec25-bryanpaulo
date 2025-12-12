document.addEventListener('DOMContentLoaded', () => {
    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    const todoForm = document.getElementById('todo-form');
    const todoList = document.getElementById('todo-list');
    const filterSelect = document.getElementById('filter-select');

    const saveTodos = () => {
        localStorage.setItem('todos', JSON.stringify(todos));
    };

    const renderTodos = (filter = 'all') => {
        todoList.innerHTML = ''; 

        const filteredTodos = todos.filter(todo => {
            if (filter === 'all') return true;
            if (filter === 'active') return !todo.completed;
            if (filter === 'completed') return todo.completed;
            return true;
        });
        
        filteredTodos.forEach((todo, index) => {
            const listItem = document.createElement('li');
            listItem.classList.toggle('completed', todo.completed);
            
            const todoInfo = document.createElement('div');
            todoInfo.classList.add('todo-info');
            
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = todo.completed;
            checkbox.addEventListener('change', () => toggleComplete(todo.id)); // Tambahkan ID untuk identifikasi
            
            const textSpan = document.createElement('span');
            textSpan.classList.add('todo-text');
            textSpan.textContent = todo.task;
            
            const dateSpan = document.createElement('span');
            dateSpan.classList.add('todo-date');
            dateSpan.textContent = `(${todo.date})`;

            todoInfo.appendChild(checkbox);
            todoInfo.appendChild(textSpan);
            todoInfo.appendChild(dateSpan);
            
            const deleteBtn = document.createElement('button');
            deleteBtn.classList.add('delete-btn');
            deleteBtn.textContent = 'Hapus';
            deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

            listItem.appendChild(todoInfo);
            listItem.appendChild(deleteBtn);
            todoList.appendChild(listItem);
        });
    };

    const addTodo = (event) => {
        event.preventDefault();

        const todoInput = document.getElementById('todo-input');
        const todoDate = document.getElementById('todo-date');

        if (todoInput.value.trim() === '' || todoDate.value === '') {
            alert("Mohon isi kegiatan dan tanggal.");
            return; 
        }

        const newTodo = {
            id: Date.now(), 
            task: todoInput.value.trim(),
            date: todoDate.value,
            completed: false 
        };

        todos.push(newTodo);
        saveTodos(); 
        renderTodos(filterSelect.value); 

        todoInput.value = '';
        todoDate.value = '';
    };

    const deleteTodo = (id) => {
        todos = todos.filter(todo => todo.id !== id);
        saveTodos();
        renderTodos(filterSelect.value);
    };

    const toggleComplete = (id) => {
        const todoIndex = todos.findIndex(todo => todo.id === id);
        if (todoIndex > -1) {
            todos[todoIndex].completed = !todos[todoIndex].completed;
            saveTodos();
            renderTodos(filterSelect.value);
        }
    };

    todoForm.addEventListener('submit', addTodo);
    filterSelect.addEventListener('change', (e) => renderTodos(e.target.value));

    renderTodos();
});