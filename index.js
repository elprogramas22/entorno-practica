import express from "express";
import dotenv from "dotenv";

dotenv.config(); // MUY IMPORTANTE

const app = express();

app.get("/config", (req, res) => {
    res.json({
        modo: process.env.MODO,
        version: process.env.VERSION
    });
});

app.listen(3000, () => {
    console.log("Servidor en puerto 3000");
});
