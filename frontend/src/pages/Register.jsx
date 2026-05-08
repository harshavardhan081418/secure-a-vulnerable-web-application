import React, { useState } from 'react';
import { api, modePath } from '../api/client';

export default function Register() {
  const [f, setF] = useState({ email: '', username: '', password: '' });
  const [msg, setMsg] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    try {
      await api(modePath('/register'), { method: 'POST', body: f });
      setMsg('Registered. You can log in.');
    } catch (e) { setMsg(e.message); }
  };
  return (
    <div className="panel" style={{ maxWidth: 460, margin: '40px auto' }}>
      <h2>Register</h2>
      <form onSubmit={submit}>
        {['email','username','password'].map(k => (
          <div key={k} style={{ marginBottom: 10 }}>
            <label>{k}</label>
            <input type={k === 'password' ? 'password' : 'text'}
              value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
          </div>
        ))}
        {msg && <div className="warning">{msg}</div>}
        <button className="primary">Create account</button>
      </form>
    </div>
  );
}
