import React, { useEffect, useState } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { api } from '../api/client';

const SEV_COLORS = { critical: '#ff4d6d', high: '#ffb300', medium: '#00d4ff', low: '#00ff9d' };

export default function SecurityDashboard() {
  const [reports, setReports] = useState([]);
  useEffect(() => { api('/api/reports').then(setReports).catch(() => {}); }, []);

  const bySeverity = ['critical','high','medium','low'].map(s => ({
    name: s, value: reports.filter(r => r.severity === s).length
  }));
  const byType = Object.entries(reports.reduce((a, r) => ({ ...a, [r.type]: (a[r.type] || 0) + 1 }), {}))
    .map(([name, value]) => ({ name, value }));

  const stats = {
    total: reports.length,
    critical: reports.filter(r => r.severity === 'critical').length,
    exploited: reports.filter(r => r.exploited).length,
    mitigated: reports.filter(r => r.mitigated).length
  };

  return (
    <>
      <div className="cards">
        <div className="card"><h3>Total Findings</h3><div className="v">{stats.total}</div></div>
        <div className="card danger"><h3>Critical</h3><div className="v">{stats.critical}</div></div>
        <div className="card warn"><h3>Exploited</h3><div className="v">{stats.exploited}</div></div>
        <div className="card"><h3>Mitigated</h3><div className="v">{stats.mitigated}</div></div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="panel">
          <h2>By Severity</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={bySeverity} dataKey="value" nameKey="name" outerRadius={90} label>
                {bySeverity.map((e, i) => <Cell key={i} fill={SEV_COLORS[e.name]} />)}
              </Pie>
              <Tooltip /><Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="panel">
          <h2>By Type</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={byType}>
              <XAxis dataKey="name" stroke="#7a89a8" fontSize={11} />
              <YAxis stroke="#7a89a8" fontSize={11} />
              <Tooltip cursor={{ fill: 'rgba(0,212,255,0.1)' }} contentStyle={{ background: '#151b2c', border: '1px solid #1f2940' }} />
              <Bar dataKey="value" fill="#00d4ff" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
}
