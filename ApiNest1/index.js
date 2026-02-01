import express from 'express';
import fs from 'fs';
import bodyParser from "body-parser"

const app = express();
app.use(bodyParser.json())
const port = process.env.PORT || 3000

let books = [
    { id: 1, title: "El principito", author: "Antoine de Saint-Exupéry" }
];

app.get("/", (req, res) => {
    console.log('Health check recibido');
    res.send("¡Hola Cloud Run! La app está viva");
});

app.get("/books", (req, res) => {
    res.json(books)
})

app.get("/books/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find((book) => book.id === id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book)
})

app.post("/books", (req, res) => {
    const body = req.body;
    const newBook = {
        id: books.length + 1,
        ...body
    };
    books.push(newBook)
    console.log(`Libro agregado: ${newBook.id}`);
    res.json(newBook)
})

app.put("/books/:id", (req, res) => {
    const body = req.body;
    const id = parseInt(req.params.id);
    const bookIndex = books.findIndex((book) => book.id === id)

    if (bookIndex === -1) return res.status(404).json({ message: "Book not found" });

    books[bookIndex] = {
        ...books[bookIndex],
        ...body,
    }
    res.json({ message: "Book updated", book: books[bookIndex] });
})


app.delete("/books/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const bookIndex = books.findIndex((book) => book.id === id)
    if (bookIndex === -1) return res.status(404).json({ message: "Book not found" });
    books.splice(bookIndex, 1)
    writeData(data)
    res.json({ message: "Book deleted" })
})

app.listen(port, () => {
    console.log('Server is running on port', port);
});