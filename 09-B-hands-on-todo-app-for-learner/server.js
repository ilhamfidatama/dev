const express = require('express');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(express.json());

let todos = [
  { id: 1, text: 'Learn JavaScript', completed: false },
  { id: 2, text: 'Build a todo app', completed: false }
];
let nextId = 3;

app.get('/api/hello', (req, res) => {
  res.json({ msg: 'Hello!' });
});

app.get('/api/todos', (req, res) => {
  res.json(todos);
});

app.post('/api/todos', (req, res) => {
  const { text } = req.body;

  if (!text || !text.trim()) {
    return res.status(400).json({ error: 'Text is required' });
  }

  const todo = {
    id: nextId++,
    text: text.trim(),
    completed: false
  };

  todos.push(todo);
  res.status(201).json(todo);
});

app.put('/api/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);

  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  todo.completed = !todo.completed;
  res.json(todo);
});

app.delete('/api/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = todos.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  todos.splice(index, 1);
  res.status(204).send();
});

app.get('/app.js', (req, res) => {
  const step = req.query.step || '0';
  const jsFile = step === '0'
    ? 'step-0-starter.js'
    : step === '1'
    ? 'step-1-display.js'
    : step === '2'
    ? 'step-2-add.js'
    : step === '3'
    ? 'step-3-delete.js'
    : step === '4'
    ? 'step-4-complete.js'
    : 'step-0-starter.js';

  res.sendFile(path.join(__dirname, jsFile));
});

app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════╗
║   Todo App - 15 Minute Version                 ║
╠════════════════════════════════════════════════╣
║   Server running at:                           ║
║   → http://localhost:${PORT}                      ║
║                                                ║
║   API Endpoints:                               ║
║   → GET    /api/hello                          ║
║   → GET    /api/todos                          ║
║   → POST   /api/todos                          ║
║   → PUT    /api/todos/:id                      ║
║   → DELETE /api/todos/:id                      ║
║                                                ║
║   Steps:                                       ║
║   → ?step=0  Starter (client-side only)        ║
║   → ?step=1  Display (client-side only)        ║
║   → ?step=2  Add (with server persistence)     ║
║   → ?step=3  Delete (with server persistence)  ║
║   → ?step=4  Complete (with server persistence)║
╚════════════════════════════════════════════════╝
  `);
});
