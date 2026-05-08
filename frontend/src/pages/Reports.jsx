import React, { useEffect, useState } from 'react';
import { api } from '../api/client';

export default function Reports() {
  const [items, setItems] = useState([]);
  useEffect(() => { api('/api/reports').then(setItems).catch(() => {}); }, []);
  return (
    <div className="panel">
      <h2>Vulnerability Reports</h2>
      <table>
        <thead><tr><th>Title</th><th>Type</th><th>Severity</th><th>Exploited</th><th>Mitigated</th></tr></thead>
        <tbody>
          {items.map(r => (
            <tr key={r._id}>
              <td>{r.title}</td><td>{r.type}</td>
              <td><span className={`badge ${r.severity}`}>{r.severity}</span></td>
              <td>{r.exploited ? '✓' : '—'}</td>
              <td>{r.mitigated ? '✓' : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
