const router = require('express').Router();
const fs = require('fs');
const path = require('path');
const { parseTodoWithAI } = require('../services/geminiService');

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

// POST - Create a new todo using AI parsing
router.post('/', async (req, res) => {
  try {
    const { text, tier } = req.body;

    if (!text || text.trim() === '') {
      return res.status(400).json({ error: 'Text is required' });
    }

    // Validate tier (default to 'go' if not provided or invalid)
    const validTiers = ['go', 'plus', 'pro'];
    const selectedTier = tier && validTiers.includes(tier.toLowerCase()) ? tier.toLowerCase() : 'go';

    // Use Gemini AI to parse the text into structured todo
    console.log(`Parsing todo text with AI (${selectedTier} tier):`, text);
    const parsedTodo = await parseTodoWithAI(text, selectedTier);
    console.log('AI parsed result:', parsedTodo);

    // Read existing todos
    const todos = readTodos();

    // Create new todo with parsed data
    const newTodo = {
      id: Date.now(),
      title: parsedTodo.title,
      description: parsedTodo.description,
      date: parsedTodo.date
    };

    // Save to database
    todos.push(newTodo);
    writeTodos(todos);

    res.status(201).json({
      success: true,
      todo: newTodo,
      originalText: text,
      tier: selectedTier
    });
  } catch (error) {
    console.error('Error creating todo with AI:', error);
    res.status(500).json({ 
      error: 'Failed to create todo',
      message: error.message 
    });
  }
});

module.exports = router;

