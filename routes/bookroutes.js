import express from "express";
import pgclient from "../db.js";

const bookRoutes = express.Router();

bookRoutes.get("/", async (req, res) => {
    let books = await pgclient.query("SELECT * FROM books");
    res.json(books.rows);
});

bookRoutes.get("/:id", async (req, res) => {
    const id = req.params.id;
    let book = await pgclient.query(
        "SELECT * FROM books WHERE book_id = $1", [id]
    );
    if (book.rows.length === 0) {
        return res.status(404).send("Book not found");
    }
    res.json(book.rows[0]);
});

bookRoutes.post("/", async (req, res) => {
    const { title, author, condition, owner_id, category_id } = req.body;
    try {
        const result = await pgclient.query(
            "INSERT INTO books (title, author, condition, owner_id, category_id) VALUES ($1, $2, $3, $4, $5) RETURNING *",
            [title, author, condition, owner_id, category_id]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json("Book has not been added");
    }
});

bookRoutes.put("/:id", async (req, res) => {
    const { title, author, condition, category_id } = req.body;
    try {
        const result = await pgclient.query(
            "UPDATE books SET title = $1, author = $2, condition = $3, category_id = $4 WHERE book_id = $5 RETURNING *",
            [title, author, condition, category_id, req.params.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Book not found" });
        }
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: "Internal server error" });
    }
});

bookRoutes.delete("/:id", async (req, res) => {
    try {
        const result = await pgclient.query(
            "DELETE FROM books WHERE book_id = $1 RETURNING *",
            [req.params.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Book not found" });
        }
        res.json({ message: "Book deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: "Internal server error" });
    }
});
export default bookRoutes;