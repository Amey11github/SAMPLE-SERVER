// server.js
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let userData = []; // In-memory array to store user input

app.post('/api/save', (req, res) => {
    const { name, email, mobile } = req.body;
    userData.push({ name, email, mobile });
    res.json({ message: 'Data saved successfully' });
});

app.get('/api/data', (req, res) => {
    res.json(userData);
});

app.listen(3000, () => {
    console.log('API Server running on http://localhost:3000');
});
