import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");

  // Load notes from backend
  const fetchNotes = () => {
    axios
      .get("http://localhost:5000/notes")
      .then((response) => {
        setNotes(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Add new note
  const addNote = () => {
    if (newNote.trim() === "") {
      alert("Please enter a note");
      return;
    }

    axios
      .post("http://localhost:5000/notes", {
        note: newNote,
      })
      .then(() => {
        setNewNote("");
        fetchNotes();
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <div className="container">
      <h1>📝 Mini Notes App</h1>

      <input
        type="text"
        placeholder="Enter your note"
        value={newNote}
        onChange={(e) => setNewNote(e.target.value)}
      />

      <button onClick={addNote}>Add Note</button>

      <h2>My Notes</h2>

      <ul>
        {notes.map((note) => (
          <li key={note.id}>{note.note}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;