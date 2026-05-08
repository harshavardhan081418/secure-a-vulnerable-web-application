import React, { useState } from 'react';
import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
import { getMode, setMode, getToken, setToken } from './api/client';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import UserDashboard from './pages/UserDashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import Profile from './pages/Profile.jsx';
import SecurityLogs from './pages/SecurityLogs.jsx';
import Reports from './pages/Reports.jsx';
import Incidents from './pages/Incidents.jsx';
import SecurityDashboard from './pages/SecurityDashboard.jsx';

export default function App() {
  const [mode, setModeState] = useState(getMode());
  const [_, force] = useState(0);
  const nav = useNavigate();

  const switchMode = (m) => { setMode(m); setModeState(m); };
  const logout = () => { setToken(null); force(x => x + 1); nav('/login'); };
  const authed = !!getToken();

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">⬢ WEBSEC LAB</div>
        <nav className="nav">
          <NavLink to="/">Security Dashboard</NavLink>
          <NavLink to="/dashboard">User Dashboard</NavLink>
          <NavLink to="/admin">Admin Panel</NavLink>
          <NavLink to="/profile">Profile</NavLink>
          <NavLink to="/logs">Security Logs</NavLink>
          <NavLink to="/reports">Vuln Reports</NavLink>
          <NavLink to="/incidents">Incidents</NavLink>
          <hr style={{ borderColor: '#1f2940', margin: '14px 0' }} />
          {authed
            ? <a href="#" onClick={(e) => { e.preventDefault(); logout(); }}>Logout</a>
            : <><NavLink to="/login">Login</NavLink><NavLink to="/register">Register</NavLink></>}
        </nav>
      </aside>

      <main className="main">
        <div className="topbar">
          <h1 style={{ margin: 0, color: 'var(--accent)' }}>Security Testing Lab</h1>
          <div className="mode">
            <span style={{ color: 'var(--muted)', fontSize: 12 }}>API MODE:</span>
            <button className={mode === 'vuln' ? 'on' : ''} onClick={() => switchMode('vuln')}>VULNERABLE</button>
            <button className={mode === 'secure' ? 'on' : ''} onClick={() => switchMode('secure')}>SECURE</button>
          </div>
        </div>
        {mode === 'vuln' && (
          <div className="warning">⚠ VULNERABLE MODE — endpoints intentionally insecure. Educational use only.</div>
        )}
        <Routes>
          <Route path="/" element={<SecurityDashboard />} />
          <Route path="/login" element={<Login onLogin={() => force(x=>x+1)} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={authed ? <UserDashboard /> : <Navigate to="/login" />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/profile" element={authed ? <Profile /> : <Navigate to="/login" />} />
          <Route path="/logs" element={<SecurityLogs />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/incidents" element={<Incidents />} />
        </Routes>
      </main>
    </div>
  );
}
