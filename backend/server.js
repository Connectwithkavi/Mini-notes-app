const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("Backend is Running Successfully!");
});

// Get Notes from MySQL
app.get("/notes", (req, res) => {
    db.query("SELECT * FROM notes", (err, results) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);
    });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
// Add Note
app.post("/notes", (req, res) => {

    const { note } = req.body;

    db.query(
        "INSERT INTO notes (note) VALUES (?)",
        [note],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Note Added Successfully!"
            });

        }
    );

});
