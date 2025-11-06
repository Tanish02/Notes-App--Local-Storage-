// Storeing Data in (Local-Storage)

import { useEffect, useState } from "react";

function NotesApp() {

    const [notes, setNotes] = useState(() => {
        const saved = localStorage.getItem("notes");
        return saved ? JSON.parse(saved) : [];

    });
    const [input, setInput] = useState("");

    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes));
    }, [notes]);

    function addNote() {
        if (input.trim() === "") return;
        setNotes([...notes, input]);
        setInput("");
    }

    function deleteNote(i) {
        setNotes(notes.filter((_, index) => index !== i));

    }

    return (
        <div style={{ textAlign: "center" }}>
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Write a Note...."
            />

            <button onClick={addNote}>
                Add
            </button>

            <ul>
                {notes.map((note, i) => (
                    <li key={i}>
                        {note} <button onClick={() => deleteNote(i)}> ❌ </button>
                    </li>
                ))}
            </ul>

        </div>
    );
}

export { NotesApp };

// End Code 