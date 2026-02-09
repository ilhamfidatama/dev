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
  // TODO: Clear the list first
  // todoList.innerHTML = '';

  // TODO: Loop through each todo
  // todos.forEach(todo => {
  //   const li = document.createElement('li');
  //   li.className = 'todo-item';
  //
  //   const span = document.createElement('span');
  //   span.className = 'todo-text';
  //   span.textContent = todo.text;
  //
  //   li.appendChild(span);
  //   todoList.appendChild(li);
  // });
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
  // TODO: Fetch from '/api/hello'
  // TODO: Convert response to JSON
  // TODO: Show alert with the message
}

// TODO: Add API button listener
// testApiBtn.addEventListener('click', testApi);

// TODO: Add form submit listener
// addForm.addEventListener('submit', (e) => {
//   e.preventDefault();
//   const text = todoInput.value.trim();
//   if (text) {
//     addTodo(text);
//     todoInput.value = '';
//     todoInput.focus();
//   }
// });

// TODO: Call renderTodos() to show initial todos
// renderTodos();
