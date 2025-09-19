import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import './AdminDashboard.css';

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [notes, setNotes] = useState([]);
  const token = localStorage.getItem('token');

  const fetchUsers = async () => {
    const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/admin/users`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setUsers(res.data);
  };

  const fetchNotes = async () => {
    const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/admin/notes`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setNotes(res.data);
  };

  useEffect(() => {
    fetchUsers();
    fetchNotes();
  }, []);

  const deleteUser = async (id) => {
    if (window.confirm('Delete user and all their notes?')) {
      await axios.delete(`${process.env.REACT_APP_API_URL}/api/admin/user/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchUsers();
      fetchNotes();
    }
  };

  const deleteNote = async (id) => {
    if (window.confirm('Delete this note?')) {
      await axios.delete(`${process.env.REACT_APP_API_URL}/api/admin/note/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchNotes();
    }
  };

  return (
    <div>
      <Navbar />
      <div className="admin-container">
        <h2>Admin Panel</h2>
        <h3>Users</h3>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td><button onClick={() => deleteUser(user._id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3>Notes</h3>
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Title</th>
              <th>Description</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {notes.map(note => (
              <tr key={note._id}>
                <td>{note.user.name} ({note.user.email})</td>
                <td>{note.title}</td>
                <td>{note.description}</td>
                <td><button onClick={() => deleteNote(note._id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;
