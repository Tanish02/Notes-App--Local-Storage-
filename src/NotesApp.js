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

    function addNotes() {
        if (input.trim() === "") return;
        setNotes([...notes, input]);
        setInput("");
    }

    function deleteNotes(i) {
        setNotes(notes.filter((_, index) => index !== i));

    }

    return (
        <div style={{ textAlign: "center" }}>
            <input

            />





        </div>
    )




}

export { NotesApp };

// End Code 