import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import pgclient from "./db.js";

const app = express();
dotenv.config();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT;

app.get("/", (request, response) => {
    response.send("BookShare API is running");
});

pgclient.connect().then(() => {
    console.log("Connected to PostgreSQL");
    app.listen(PORT, () => {
        console.log(`Listening on PORT ${PORT}`);
    });
}).catch(error => {
    console.log("Database connection failed:", error.message);
});