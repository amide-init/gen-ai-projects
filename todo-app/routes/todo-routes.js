const router = require('express').Router();
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../database/task.json');

// Helper function to read todos from file
const readTodos = () => {
  try {
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

// Helper function to write todos to file
const writeTodos = (todos) => {
  fs.writeFileSync(DB_PATH, JSON.stringify(todos, null, 2), 'utf8');
};

// GET all todos
router.get('/', (req, res) => {
  try {
    const todos = readTodos();
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read todos' });
  }
});

// POST - Create a new todo
router.post('/', (req, res) => {
  try {
    const { title, description, date } = req.body;
    const todos = readTodos();
    const newTodo = { id: Date.now(), title, description, date };
    todos.push(newTodo);
    writeTodos(todos);
    res.status(201).json(newTodo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create todo' });
  }
});

// PUT - Update a todo
router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, date } = req.body;
    const todos = readTodos();
    const index = todos.findIndex(todo => todo.id === parseInt(id));
    
    if (index === -1) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    
    todos[index] = { ...todos[index], title, description, date };
    writeTodos(todos);
    res.json(todos[index]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update todo' });
  }
});

// DELETE - Delete a todo
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const todos = readTodos();
    const filteredTodos = todos.filter(todo => todo.id !== parseInt(id));
    
    if (todos.length === filteredTodos.length) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    
    writeTodos(filteredTodos);
    res.json({ message: 'Todo deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete todo' });
  }
});

module.exports = router;