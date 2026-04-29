const express = require('express');
const app = express();

// Example: /search?name=John&age=25
app.get('/search', (req, res) => {
  res.send(req.query); // { name: 'John', age: '25' }
});

// Real-time use: /products?page=2&limit=10
app.get('/products', (req, res) => {
  const { page, limit } = req.query;
  res.send(`Page: ${page}, Limit: ${limit}`);
});

app.listen(3003);
