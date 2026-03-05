import React, { useState } from 'react';
import Layout from './components/Layout';
import Sidebar from './components/Sidebar';
import Editor from './components/Editor';
import WeatherPanel from './components/WeatherPanel';
import { initialNotes, weatherData } from './data/mockData';
import './index.css';

const App = () => {
  const [notes, setNotes] = useState(initialNotes);
  const [activeNoteId, setActiveNoteId] = useState(initialNotes[0].id);

  const activeNote = notes.find(n => n.id === activeNoteId);

  const handleUpdateNote = (updatedNote) => {
    setNotes(prev => prev.map(n => n.id === updatedNote.id ? updatedNote : n));
  };

  const handleNewNote = () => {
    const newNote = {
      id: Date.now(),
      title: '',
      content: '',
      updatedAt: 'just now'
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
  };

  const handleDeleteNote = (id) => {
    const remaining = notes.filter(n => n.id !== id);
    setNotes(remaining);
    if (activeNoteId === id) {
      setActiveNoteId(remaining.length > 0 ? remaining[0].id : null);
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
