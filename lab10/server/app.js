// Builds the Express app and exports it. server.js starts it, so tests can
// import the app without opening a port or connecting to a database.
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Posts = require('./models/post');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

// Fail fast on database routes when MongoDB is not connected
const requireDatabase = (req, res, next) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({ error: 'Database not connected' });
    }
    next();
};

// READ
app.get('/api/posts', requireDatabase, async (req, res) => {
    res.json(await Posts.find().sort({ _id: -1 }));
});

// CREATE
app.post('/api/posts', requireDatabase, async (req, res) => {
    const { name, content } = req.body ?? {};
    const newPost = await Posts.create({ name, content });
    res.status(201).json(newPost);
});

module.exports = app;
