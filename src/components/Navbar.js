import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar({ setLoginType }) {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const userEmail = localStorage.getItem('userEmail');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    navigate('/');
  };

  const goToAdminLogin = () => {
    setLoginType('admin');  // set the login type
    navigate('/');           // go to login page
  };

  return (
    <nav className="navbar">
      <h1>Notes Manager</h1>
      <div className="navbar-buttons">
        {!token && (
          <button className="admin-btn" onClick={goToAdminLogin}>
            Admin Login
          </button>
        )}
        {token && userEmail === 'admin@example.com' && (
          <button className="admin-btn" onClick={() => navigate('/admin')}>
            Admin Panel
          </button>
        )}
        {token && (
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
