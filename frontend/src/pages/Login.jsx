import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, modePath, setToken } from '../api/client';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('admin@lab.local');
  const [password, setPassword] = useState('admin123');
  const [err, setErr] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const data = await api(modePath('/login'), { method: 'POST', body: { email, password } });
      setToken(data.token);
      onLogin?.();
      nav('/dashboard');
    } catch (e) { setErr(e.message); }
  };

  return (
    <div className="panel" style={{ maxWidth: 460, margin: '40px auto' }}>
      <h2>Sign In</h2>
      <form onSubmit={submit}>
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
        <div style={{ height: 10 }} />
        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <div style={{ height: 16 }} />
        {err && <div className="warning">{err}</div>}
        <button className="primary" type="submit">Authenticate</button>
      </form>
      <p style={{ color: 'var(--muted)', fontSize: 12, marginTop: 16 }}>
        Try injecting <code>{`{"$ne": null}`}</code> for both fields in VULNERABLE mode (see Burp).
      </p>
    </div>
  );
}
