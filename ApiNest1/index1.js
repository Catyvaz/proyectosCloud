import express from 'express';
import fs from 'fs';
import bodyParser from "body-parser"

const app = express();
app.use(bodyParser.json())
const port = process.env.PORT || 3000

let books = [
    { id: 1, title: "El principito", author: "Antoine de Saint-Exupéry" }
];

const readData = () => {
    try {
        const data = fs.readFileSync("./database.json");
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading the file:", error);
    }
}

const writeData = (newData) => {
    try {
        fs.writeFileSync("./database.json", JSON.stringify(newData));
    } catch (error) {
        console.error("Error reading the file:", error);
    }
}

app.get("/", (req, res) => {
    console.log('Health check recibido');
    res.send("¡Hola Cloud Run! La app está viva");
});

app.get("/books", (req, res) => {
    const data = readData();
    res.json(data.books)
})

app.get("/books/:id", (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const book = data.books.find((book) => book.id === id);
    res.json(book)
})

app.post("/books", (req, res) => {
    const data = readData();
    const body = req.body;
    const newBook = {
        id: data.books.length + 1,
        ...body
    };
    data.books.push(newBook)
    writeData(data)
    res.json(newBook)
})

app.put("/books/:id", (req, res) => {
    const data = readData();
    const body = req.body;
    const id = parseInt(req.params.id);
    const bookIndex = data.books.findIndex((book) => book.id === id)
    data.books[bookIndex] ={
        ...data.books[bookIndex],
        ...body,
    }
    writeData(data)
    res.json({message : "Book updated" })
})


app.delete("/books/:id", (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const bookIndex = data.books.findIndex((book) => book.id === id)
    data.books.splice(bookIndex, 1)
    writeData(data)
    res.json({message : "Book deleted" })
})

app.listen(port, () => {
    console.log('Server is running on port', port );
});