import React, { useEffect, useState } from 'react';
import { api } from '../api/client';

export default function SecurityLogs() {
  const [logs, setLogs] = useState([]);
  const [err, setErr] = useState('');
  useEffect(() => { api('/api/logs').then(setLogs).catch(e => setErr(e.message)); }, []);
  return (
    <div className="panel">
      <h2>Security Logs</h2>
      {err && <div className="warning">{err}</div>}
      <table>
        <thead><tr><th>When</th><th>Type</th><th>Email</th><th>IP</th><th>UA</th></tr></thead>
        <tbody>
          {logs.map(l => (
            <tr key={l._id}>
              <td>{new Date(l.createdAt).toLocaleString()}</td>
              <td><span className={`badge ${l.type.includes('fail') ? 'high' : 'low'}`}>{l.type}</span></td>
              <td>{l.email}</td><td>{l.ip}</td><td style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis' }}>{l.userAgent}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
