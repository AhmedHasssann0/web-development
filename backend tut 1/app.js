const express = require("express");

const app = express();
app.use(express.json());

const books = [
    { id: 1, title: "Clean Code", author: "Robert C. Martin" },
    { id: 2, title: "The Pragmatic Programmer", author: "Andrew Hunt" }
];

// GET /books
app.get("/books", (req, res) => {
    res.send(books);
});

// GET /books/:id
app.get("/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const book = books.find((b) => b.id === id);

    if (!book) {
        return res.status(404).send("Book not found");
    }
    res.send(book);
});

// POST /books
app.post("/books", (req, res) => {
    const title = req.body.title;
    const author = req.body.author;

    if (!title || !author) {
        return res.status(400).send("title and author are required");
    }

    const id = books.length ? books[books.length - 1].id + 1 : 1;
    const newBook = { id, title, author };
    books.push(newBook);
    res.status(201).send(newBook);
});

// DELETE /books/:id
app.delete("/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = books.findIndex((b) => b.id === id);

    if (index === -1) {
        return res.status(404).send("Book not found");
    }

    books.splice(index, 1);
    res.send("Book deleted");
});

app.listen(5000, () => {
    console.log("Server listening on port 5000");
});