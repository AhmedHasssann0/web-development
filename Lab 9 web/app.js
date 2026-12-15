const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
require('dotenv').config({ path: 'atlas-credentials.env' });
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const uri = "mongodb+srv://hassanabdelreheem10_db_user:FAtkr8Yzus8AGixJ@mydatabase.zmm5apm.mongodb.net";

const postSchema = new mongoose.Schema({
    name: String,
    content: String
});
const Posts = mongoose.model('Posts', postSchema);

// CREATE
app.post('/api/posts', async (req, res) => {
    const newPost = await Posts.create({ name: req.body.name, content: req.body.content });
    res.send(newPost);
});

const databaseConnect = async () => {
    try {
        await mongoose.connect(uri);
        console.log('Successful Connection to MongoDB');
        app.listen(3000, () => console.log('Server running on http://localhost:3000'));
    } catch (error) {
        console.log(error);
    }
};

databaseConnect();