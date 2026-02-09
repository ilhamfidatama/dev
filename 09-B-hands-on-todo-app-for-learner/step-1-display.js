let todos = [
  { id: 1, text: 'Learn JavaScript', completed: false },
  { id: 2, text: 'Build a todo app', completed: false }
];

let nextId = 3;

const addForm = document.getElementById('addForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');
const testApiBtn = document.getElementById('testApiBtn');

function renderTodos() {
  todoList.innerHTML = '';

  todos.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-item';

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = todo.text;

    li.appendChild(span);
    todoList.appendChild(li);
  });
}

function addTodo(text) {
  // TODO: Create new todo object
  // TODO: Add to todos array
  // TODO: Call renderTodos()
}

function deleteTodo(id) {
  // TODO: Remove todo from array
  // TODO: Call renderTodos()
}

function toggleTodo(id) {
  // TODO: Find the todo
  // TODO: Toggle completed status
  // TODO: Call renderTodos()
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

// TODO: Add form submit listener

renderTodos();
