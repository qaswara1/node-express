const express = require('express');
const app = express();
const PORT = 3000;

// Middleware 1 - רץ על כל מסלול
app.use((req, res, next) => {
  console.log('Hello1');
  res.set('Content-Type', 'text/html; charset=utf-8');
  res.write('<p>Hello1</p>');
  next();
});

// Middleware 2 - רץ על כל מסלול
app.use((req, res, next) => {
  console.log('Hello2');
  res.write('<p>Hello2</p>');
  next();
});

// כל מסלול שמתחיל ב- users/
app.use('/users', (req, res) => {
  res.end(`
    <h1>Users Page</h1>
    <p>You requested: ${req.originalUrl}</p>
  `);
});

// כל מסלול אחר
app.use((req, res) => {
  res.end(`
    <h2>General Page</h2>
    <p>This is the default content for: ${req.originalUrl}</p>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
