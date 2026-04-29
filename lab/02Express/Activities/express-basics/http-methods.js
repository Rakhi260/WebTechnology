// HTTP Methods Example
// GET: Fetch data
// POST: Create data
// PUT: Update/replace data
// DELETE: Remove data

const express = require('express');
const app = express();

app.get('/get', (req, res) => res.send('GET method'));
app.post('/post', (req, res) => res.send('POST method'));
app.put('/put', (req, res) => res.send('PUT method'));
app.delete('/delete', (req, res) => res.send('DELETE method'));

app.listen(3001, () => console.log('Server running on 3001'));
