import React, { useEffect, useState } from 'react';
import { api, modePath, getMode } from '../api/client';

export default function UserDashboard() {
  const [comments, setComments] = useState([]);
  const [body, setBody] = useState('');

  const load = () => api(modePath('/comments')).then(setComments).catch(() => {});
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api(modePath('/comments'), { method: 'POST', body: { author: 'me', body } });
    setBody(''); load();
  };

  return (
    <>
      <div className="panel">
        <h2>Post a comment</h2>
        <form onSubmit={submit}>
          <textarea rows={3} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Try: <img src=x onerror=alert(1)>" />
          <div style={{ height: 10 }} />
          <button className="primary">Submit</button>
        </form>
      </div>
      <div className="panel">
        <h2>Comments</h2>
        {comments.map(c => (
          <div key={c._id} style={{ borderBottom: '1px solid var(--border)', padding: '10px 0' }}>
            <strong>{c.author}</strong>
            {/* In VULN mode we render raw HTML — Stored XSS! In SECURE mode, body is sanitized. */}
            {getMode() === 'vuln'
              ? <div dangerouslySetInnerHTML={{ __html: c.body }} />
              : <div>{c.body}</div>}
          </div>
        ))}
      </div>
    </>
  );
}
