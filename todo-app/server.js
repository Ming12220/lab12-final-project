const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = '/data/todos.json';

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Helper: read todos from file
function readTodos() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    }
  } catch (e) {
    console.error('Error reading data file:', e.message);
  }
  return [];
}

// Helper: write todos to file
function writeTodos(todos) {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
}

// API Routes
app.get('/api/todos', (req, res) => {
  const todos = readTodos();
  res.json(todos.reverse());
});

app.post('/api/todos', (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: 'Title is required' });
  
  const todos = readTodos();
  const newTodo = {
    id: Date.now(),
    title,
    completed: false,
    created_at: new Date().toISOString()
  };
  todos.push(newTodo);
  writeTodos(todos);
  res.json(newTodo);
});

app.put('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;
  const todos = readTodos();
  const todo = todos.find(t => t.id == id);
  
  if (!todo) return res.status(404).json({ error: 'Todo not found' });
  
  if (title !== undefined) todo.title = title;
  if (completed !== undefined) todo.completed = completed;
  writeTodos(todos);
  res.json(todo);
});

app.delete('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  let todos = readTodos();
  todos = todos.filter(t => t.id != id);
  writeTodos(todos);
  res.json({ message: 'Deleted' });
});

app.listen(PORT, () => {
  console.log(`Todo App running on port ${PORT}`);
});
