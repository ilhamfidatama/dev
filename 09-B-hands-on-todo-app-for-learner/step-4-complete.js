let todos = [];

const addForm = document.getElementById('addForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');
const testApiBtn = document.getElementById('testApiBtn');

async function fetchTodos() {
  try {
    const response = await fetch('/api/todos');
    todos = await response.json();
    renderTodos();
  } catch (error) {
    console.error('Error fetching todos:', error);
  }
}

function renderTodos() {
  todoList.innerHTML = '';

  if (todos.length === 0) {
    todoList.innerHTML = '<li style="text-align: center; padding: 20px; color: #999;">No todos yet. Add one above!</li>';
    return;
  }

  todos.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-item';

    if (todo.completed) {
      li.classList.add('completed');
    }

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', () => toggleTodo(todo.id));

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = todo.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });
}

async function addTodo(text) {
  try {
    const response = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });

    if (!response.ok) {
      throw new Error('Failed to add todo');
    }

    const newTodo = await response.json();
    todos.push(newTodo);
    renderTodos();
  } catch (error) {
    console.error('Error adding todo:', error);
    alert('Failed to add todo');
  }
}

async function deleteTodo(id) {
  try {
    const response = await fetch(`/api/todos/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      throw new Error('Failed to delete todo');
    }

    todos = todos.filter(t => t.id !== id);
    renderTodos();
  } catch (error) {
    console.error('Error deleting todo:', error);
    alert('Failed to delete todo');
  }
}

async function toggleTodo(id) {
  try {
    const response = await fetch(`/api/todos/${id}`, {
      method: 'PUT'
    });

    if (!response.ok) {
      throw new Error('Failed to toggle todo');
    }

    const updatedTodo = await response.json();
    const index = todos.findIndex(t => t.id === id);

    if (index !== -1) {
      todos[index] = updatedTodo;
      renderTodos();
    }
  } catch (error) {
    console.error('Error toggling todo:', error);
    alert('Failed to toggle todo');
  }
}

async function testApi() {
  try {
    const response = await fetch('/api/hello');
    const data = await response.json();
    alert(`API says: ${data.msg}`);
  } catch (error) {
    console.error('API Error:', error);
    alert('Failed to fetch API');
  }
}

if (testApiBtn) {
  testApiBtn.addEventListener('click', testApi);
}

if (addForm) {
  addForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const text = todoInput.value.trim();

    if (text) {
      addTodo(text);
      todoInput.value = '';
      todoInput.focus();
    }
  });
}

fetchTodos();
