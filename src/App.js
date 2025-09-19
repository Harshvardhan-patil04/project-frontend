import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import Navbar from './components/Navbar';
import './App.css';

function App() {
  const [loginType, setLoginType] = useState('user'); // track user/admin login

  return (
    <Router>
      <ConditionalNavbar setLoginType={setLoginType} />
      <Routes>
        <Route path="/" element={<Login loginType={loginType} />} />
        <Route path="/admin-login" element={<Login loginType="admin" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

// Show Navbar only on certain routes
function ConditionalNavbar({ setLoginType }) {
  const location = useLocation();
  const hideNavbarRoutes = ['/admin', '/admin-login', '/admin-dashboard']; // hide on admin pages
  if (hideNavbarRoutes.includes(location.pathname)) return null;
  return <Navbar setLoginType={setLoginType} />;
}

export default App;
