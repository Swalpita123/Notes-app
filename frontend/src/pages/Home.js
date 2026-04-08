import React, {useState, useEffect} from 'react';
import {getNotes, createNote, deleteNote } from "../services.js/api";


import NoteForm from '../components/NoteForm';
import NoteCard from '../components/NoteCard';
import SearchBar from '../components/SearchBar';

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");

  const fetchNotes = async () => {
    const res = await getNotes({search});
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, [search]);

  const addNote = async (data) => {
    await createNote(data);
    fetchNotes();
  };

  const removeNote = async (id) => {
    await deleteNote(id);
    fetchNotes();
  };
  return (
    <div >
      <SearchBar onSearch={setSearch}/>
      <NoteForm onAdd={addNote}/>
      {notes.map((note) => (
        <NoteCard
         key={note._id}
         note={note}
         onDelete={removeNote}
        />
      ))}
    </div>
  );
}
