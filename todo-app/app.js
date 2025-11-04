require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const todoRoutes = require('./routes/todo-routes');
const todoRoutesV2 = require('./routes/todo-route-v2');

app.use('/todos', todoRoutes);
app.use('/todos/v2', todoRoutesV2);  // AI-powered route

const port = 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  console.log(`✨ AI-powered endpoint available at /todos/v2`);
});