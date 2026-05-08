import React, { useEffect, useState } from 'react';
import { api } from '../api/client';

export default function Incidents() {
  const [items, setItems] = useState([]);
  const [err, setErr] = useState('');
  useEffect(() => { api('/api/incidents').then(setItems).catch(e => setErr(e.message)); }, []);
  return (
    <div className="panel">
      <h2>Incident Response</h2>
      {err && <div className="warning">{err} (admin login required)</div>}
      {items.map(i => (
        <div key={i._id} style={{ borderBottom: '1px solid var(--border)', padding: '12px 0' }}>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <strong>{i.title}</strong>
            <span className={`badge ${i.severity}`}>{i.severity}</span>
          </div>
          <div style={{ color: 'var(--muted)', fontSize: 12, margin: '4px 0' }}>
            {i.category} · {i.status} · {new Date(i.createdAt).toLocaleString()}
          </div>
          <div>{i.description}</div>
          {i.evidence?.length > 0 && (
            <pre style={{ background: '#0c1322', padding: 10, borderRadius: 6, marginTop: 8, fontSize: 12 }}>
              {i.evidence.join('\n')}
            </pre>
          )}
        </div>
      ))}
    </div>
  );
}
