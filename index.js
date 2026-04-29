const express = require('express');
const db = require('./db');
const app = express();

app.use(express.json());

app.get('/books', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM books');
        res.json({ success: true, data: rows });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/books', async (req, res) => {
    const { title, author, price, stock } = req.body;
    try {
        await db.query('INSERT INTO books (title, author, price, stock) VALUES (?, ?, ?, ?)', 
        [title, author, price, stock]);
        res.status(201).json({ success: true, message: 'Book added successfully!' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));