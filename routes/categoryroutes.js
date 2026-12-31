import express from "express";
import pgclient from "../db.js";

const categoryRoutes = express.Router();

categoryRoutes.get("/", async (req, res) => {
    let categories = await pgclient.query("SELECT * FROM categories");
    res.json(categories.rows);
});

export default categoryRoutes;