import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const token = localStorage.getItem('token');

  const fetchNotes = async () => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/notes`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotes(res.data);
    } catch (err) {
      console.error('Error fetching notes:', err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleAddNote = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/api/notes`,
        { title, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTitle('');
      setDescription('');
      fetchNotes();
    } catch (err) {
      console.error('Error adding note:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${process.env.REACT_APP_API_URL}/api/notes/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchNotes();
    } catch (err) {
      console.error('Error deleting note:', err);
    }
  };

  const handleUpdate = async (id, updatedNote) => {
    try {
      await axios.put(
        `${process.env.REACT_APP_API_URL}/api/notes/${id}`,
        updatedNote,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchNotes();
    } catch (err) {
      console.error('Error updating note:', err);
    }
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <form onSubmit={handleAddNote}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
        <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" required />
        <button type="submit">Add Note</button>
      </form>

      <ul>
        {notes.map((note) => (
          <li key={note._id}>
            <h3>{note.title}</h3>
            <p>{note.description}</p>
            <button onClick={() => handleDelete(note._id)}>Delete</button>
            {/* Add update logic/UI here */}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
