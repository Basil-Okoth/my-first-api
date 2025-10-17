const express = require('express');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();
const port = 3000;

app.use(express.json());

// Root route - ADD THIS BACK
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to my Todo API!', 
    endpoints: {
      getAll: 'GET /todos',
      create: 'POST /todos'
    }
  });
});

// GET all todos (from REAL database)
app.get('/todos', async (req, res) => {
  const todos = await prisma.todo.findMany();
  res.json(todos);
});

// Create new todo (in REAL database)
app.post('/todos', async (req, res) => {
  const newTodo = await prisma.todo.create({
    data: {
      task: req.body.task,
      completed: false
    }
  });
  res.json(newTodo);
});


app.listen(port, () => {
  console.log('🚀 Todo API with REAL DATABASE running at http://localhost:3000');
});