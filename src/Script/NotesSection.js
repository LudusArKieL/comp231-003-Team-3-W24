// Language: JavaScript (React)
import { useState } from "react";

// Function: This component represents a section for taking notes. It allows users to add and delete notes.
export function NotesSection() {
    const [notes, setNotes] = useState([]);
    const [inputValue, setInputValue] = useState('');
  
    const handleInputChange = (e) => {
      setInputValue(e.target.value);
    };
  
    const handleAddNote = () => {
      if (inputValue.trim() !== '') {
        setNotes([...notes, inputValue]);
        setInputValue('');
      }
    };
  
    const handleDeleteNote = (index) => {
      const newNotes = [...notes];
      newNotes.splice(index, 1);
      setNotes(newNotes);
    };
  
    return (
      <div className="note-container"> 
        <div>
          <input type="text" value={inputValue} onChange={handleInputChange} placeholder="Enter your note" />
          <button onClick={handleAddNote}>Add Note</button>
        </div>
        <ul>
          {notes.map((note, index) => (
            <li key={index}>
              <span>{note}</span>
              <button onClick={() => handleDeleteNote(index)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  
  export default NotesSection;