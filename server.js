const { error } = require('console');
const express = require('express');
require('dotenv').config();
const PORT = process.env.PORT;
const app = express();

app.use(express.json());

app.get('/', (req, res) => res.send('My Week 2 API!'))

app.post('/user', (req, res) => {
    const{name, email} = req.body;

    if (!name || !email) {
        return res.status(400).json({error: 'Missing credentials'})
    }

    res.status(201).json({message: `Hello,${name}`})
})

app.get('/user/:id', (req, res) => {
    res.json({id: req.params.id, name: 'User Profile'})
})

app.listen(PORT, async() => {
    console.log('API running in port')
})