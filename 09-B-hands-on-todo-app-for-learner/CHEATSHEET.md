# Todo App Cheatsheet - Quick Reference

## DOM Methods

```javascript
// Get element
document.getElementById('myId')

// Create element
const div = document.createElement('div')

// Set text
element.textContent = 'Hello'

// Set class
element.className = 'my-class'

// Add to class list
element.classList.add('completed')

// Add to page
parentElement.appendChild(childElement)

// Clear all children
element.innerHTML = ''
```

## Event Listeners

```javascript
// Listen for click
button.addEventListener('click', () => {
  // Do something
})

// Listen for form submit
form.addEventListener('submit', (e) => {
  e.preventDefault() // Stop page reload!
  // Handle form
})

// Listen for change (checkbox)
checkbox.addEventListener('change', () => {
  // Handle change
})
```

## Array Methods

```javascript
// Loop through array
array.forEach(item => {
  console.log(item)
})

// Add to end
array.push(item)

// Filter (keep matching items)
const filtered = array.filter(item => item.id !== 5)

// Find one item
const found = array.find(item => item.id === 5)
```

## Step-by-Step Checklist

### ✓ Step 1: Display Todos (5 min)

```javascript
function renderTodos() {
  todoList.innerHTML = ''

  todos.forEach(todo => {
    const li = document.createElement('li')
    li.className = 'todo-item'

    const span = document.createElement('span')
    span.className = 'todo-text'
    span.textContent = todo.text

    li.appendChild(span)
    todoList.appendChild(li)
  })
}

renderTodos() // Don't forget to call it!
```

### ✓ Step 2: Add Todos (10 min)

```javascript
function addTodo(text) {
  const newTodo = {
    id: nextId++,
    text: text,
    completed: false
  }
  todos.push(newTodo)
  renderTodos()
}

addForm.addEventListener('submit', (e) => {
  e.preventDefault()

  const text = todoInput.value.trim()

  if (text) {
    addTodo(text)
    todoInput.value = ''
    todoInput.focus()
  }
})
```

### ✓ Step 3: Delete Todos (13 min)

```javascript
function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id)
  renderTodos()
}

// In renderTodos(), add:
const deleteBtn = document.createElement('button')
deleteBtn.textContent = 'Delete'
deleteBtn.className = 'delete-btn'
deleteBtn.addEventListener('click', () => deleteTodo(todo.id))

li.appendChild(deleteBtn)
```

### ✓ Step 4: Toggle Complete (15 min) - BONUS

```javascript
function toggleTodo(id) {
  const todo = todos.find(t => t.id === id)
  if (todo) {
    todo.completed = !todo.completed
    renderTodos()
  }
}

// In renderTodos(), add:
if (todo.completed) {
  li.classList.add('completed')
}

const checkbox = document.createElement('input')
checkbox.type = 'checkbox'
checkbox.checked = todo.completed
checkbox.addEventListener('change', () => toggleTodo(todo.id))

li.appendChild(checkbox)
```

## Common Mistakes

❌ **Forgot to call renderTodos()**
```javascript
// At the bottom:
renderTodos() // Add this!
```

❌ **Form reloads page**
```javascript
form.addEventListener('submit', (e) => {
  e.preventDefault() // Must have this!
  // ...
})
```

❌ **Delete button calls function immediately**
```javascript
// Wrong:
button.addEventListener('click', deleteTodo(todo.id))

// Right:
button.addEventListener('click', () => deleteTodo(todo.id))
```

❌ **Forgot to re-render after changes**
```javascript
function addTodo(text) {
  todos.push(newTodo)
  renderTodos() // Don't forget this!
}
```

## Debugging Tips

```javascript
// See what's in todos array
console.log(todos)

// See when function is called
console.log('addTodo called with:', text)

// Check if element exists
console.log('todoList:', todoList)
```

## File Structure

```
step-0-starter.html    ← Start here
step-1-display.html    ← Check your work
step-2-add.html        ← Check your work
step-3-delete.html     ← Check your work
step-4-complete.html   ← Final version
```

---

**Remember:** Open the console (F12) to see errors!
