import React, { useEffect, useState } from 'react';
import { api, modePath } from '../api/client';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [err, setErr] = useState('');

  const load = () => api(modePath('/admin/users')).then(setUsers).catch(e => setErr(e.message));
  useEffect(() => { load(); }, []);

  const del = async (id) => {
    await api(modePath(`/admin/users/${id}`), { method: 'DELETE' });
    load();
  };

  return (
    <div className="panel">
      <h2>Admin — Users</h2>
      {err && <div className="warning">{err}</div>}
      <table>
        <thead><tr><th>Email</th><th>Username</th><th>Role</th><th>SSN (sensitive)</th><th></th></tr></thead>
        <tbody>
          {users.map(u => (
            <tr key={u._id}>
              <td>{u.email}</td><td>{u.username}</td>
              <td><span className={`badge ${u.role === 'admin' ? 'critical' : 'low'}`}>{u.role}</span></td>
              <td>{u.ssn || '—'}</td>
              <td><button className="danger" onClick={() => del(u._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
