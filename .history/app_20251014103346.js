const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.json({ message: 'My first API is working!', success: true });
});

app.listen(port, () => {
  console.log(🚀 Server running at http://localhost:3000);
});