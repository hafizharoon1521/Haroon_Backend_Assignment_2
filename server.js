const express = require("express");

const app = express();
const PORT = 5000;

// Middleware (IMPORTANT - must be here)
app.use(express.json());

// Array storage
let notes = [];

/* =========================
   GET ALL NOTES
========================= */
app.get("/notes", (req, res) => {
  res.json(notes);
});

/* =========================
   GET SINGLE NOTE
========================= */
app.get("/notes/:id", (req, res) => {
  const id = Number(req.params.id);

  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.json(note);
});

/* =========================
   CREATE NOTE
========================= */
app.post("/notes", (req, res) => {
  console.log("BODY:", req.body); // DEBUG (you can remove later)

  const { title, content } = req.body || {};

  if (!title || !content) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  const newNote = {
    id: notes.length + 1,
    title,
    content,
    createdAt: new Date().toISOString().split("T")[0],
  };

  notes.push(newNote);

  res.status(201).json({
    message: "Note created successfully",
    note: newNote,
  });
});

/* =========================
   UPDATE NOTE
========================= */
app.put("/notes/:id", (req, res) => {
  const id = Number(req.params.id);

  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  const { title, content } = req.body || {};

  if (title) note.title = title;
  if (content) note.content = content;

  res.json({
    message: "Note updated successfully",
    note,
  });
});

/* =========================
   DELETE NOTE
========================= */
app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = notes.findIndex((n) => n.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Note not found" });
  }

  notes.splice(index, 1);

  res.json({ message: "Note deleted successfully" });
});

/* =========================
   START SERVER
========================= */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});