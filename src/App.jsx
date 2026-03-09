import React, { useState, useEffect, use } from 'react';
import Layout from './components/Layout';
import Sidebar from './components/Sidebar';
import Editor from './components/Editor';
import WeatherPanel from './components/WeatherPanel';
import { weatherData } from './data/mockData';
import './index.css';

const App = () => {
  const [notes, setNotes] = useState([]);
  const [activeNoteId, setActiveNoteId] = useState(null);
  useEffect(() => {
    // Simulate fetching notes from an API or local storage
    fetch("http://localhost:8000/api/notes")
    .then(res => res.json())
    .then(data => {
      setNotes(data);
      if (data.length > 0) {
        setActiveNoteId(data[0]._id);
      }
    })
    .catch(err => console.error(err));
;
  }, []);

  const activeNote = notes.find(n => n._id === activeNoteId);


  //Update note function that will be passed to the editor component,
  //  it will update the note in the state and also make an API call
  //  to update the note in the backend
  const handleUpdateNote = async (updatedNote) => {

    if (!updatedNote?._id) return;

    const res = await fetch(`http://localhost:8000/api/notes/${updatedNote._id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(updatedNote)
  });

  if (!res.ok) {
    console.error('Failed to update note');
    return;
  }
    setNotes(prev => prev.map(n => n._id === updatedNote._id ? updatedNote : n));
  };


  //New Note function that will be passed to the sidebar component, 
  //it will create a new note in the state and also make an API call
  // to create the note in the backend
  const handleNewNote = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: "Untitled",
          content: "Start writing your note here..."
        })
      });

      const data = await res.json();
      console.log("SERVER RESPONSE:", data);

      if (!res.ok) {
        console.error("Failed to create note:", data);
        return;
      }

      setNotes(prev => [data, ...prev]);
      setActiveNoteId(data._id);

    } catch (error) {
      console.error("Error creating note:", error);
    }
  };

//Delete Note function that will be passed to the sidebar component,
// it will delete the note from the state and also make an API call
// to delete the note from the backend
  const handleDeleteNote = async (id) => {
    await fetch(`http://localhost:8000/api/notes/${id}`, {
      method: "DELETE"
    });
    const remaining = notes.filter(n => n._id !== id);
    setNotes(remaining);
    if (activeNoteId === id) {
      setActiveNoteId(remaining.length > 0 ? remaining[0]._id : null);
    }
  };

  return (
    <>
      <Layout
        sidebar={
          <Sidebar
            notes={notes}
            activeNoteId={activeNoteId}
            onNoteSelect={setActiveNoteId}
            onNewNote={handleNewNote}
            onDeleteNote={handleDeleteNote}
          />
        }
        editor={
          <Editor
            note={activeNote}
            onUpdateNote={handleUpdateNote}
          />
        }
        weather={
          <WeatherPanel
            weather={weatherData}
          />
        }
      />
    </>
  );
};

export default App;
