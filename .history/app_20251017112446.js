const express = require('express');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();
const port = 3000;

app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to my Todo API!', 
    endpoints: {
      getAll: 'GET /todos',
      create: 'POST /todos',
      update: 'PUT /todos/:id',
      delete: 'DELETE /todos/:id'
    }
  });
});

// GET all todos
app.get('/todos', async (req, res) => {
  const todos = await prisma.todo.findMany();
  res.json(todos);
});

// CREATE new todo
app.post('/todos', async (req, res) => {
  const newTodo = await prisma.todo.create({
    data: {
      task: req.body.task,
      completed: false
    }
  });
  res.json(newTodo);
});

// UPDATE todo
app.put('/todos/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const updatedTodo = await prisma.todo.update({
    where: { id: id },
    data: { completed: req.body.completed }
  });
  res.json(updatedTodo);
});

// DELETE todo
app.delete('/todos/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  await prisma.todo.delete({
    where: { id: id }
  });
  res.json({ message: 'Todo deleted successfully' });
});

// Start server
app.listen(port, () => {
  console.log('🚀 Todo API with REAL DATABASE running at http://localhost:3000');
});