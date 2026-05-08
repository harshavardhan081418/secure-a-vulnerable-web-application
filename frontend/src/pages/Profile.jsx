import React, { useEffect, useState } from 'react';
import { api, modePath, getToken } from '../api/client';

function decode(t) { try { return JSON.parse(atob(t.split('.')[1])); } catch { return {}; } }

export default function Profile() {
  const [me, setMe] = useState(null);
  useEffect(() => {
    const claims = decode(getToken() || '');
    if (!claims.id) return;
    api(modePath(`/users/${claims.id}`)).then(setMe).catch(() => {});
  }, []);
  if (!me) return <div className="panel">Loading…</div>;
  return (
    <div className="panel">
      <h2>Profile</h2>
      <pre style={{ background: '#0c1322', padding: 14, borderRadius: 8, overflow: 'auto' }}>
        {JSON.stringify(me, null, 2)}
      </pre>
    </div>
  );
}
