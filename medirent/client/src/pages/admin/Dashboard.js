import { useEffect, useState } from 'react';
import api from '../../services/api';

function Stat({ label, value }) {
  return <div className="stat"><div className="label">{label}</div><div className="value">{value}</div></div>;
}
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export default function AdminDashboard() {
  const [d, setD] = useState(null);
  useEffect(() => { api.get('/analytics/admin').then((r) => setD(r.data)); }, []);
  if (!d) return <div className="center-loader"><div className="spinner" /></div>;
  const max = Math.max(1, ...d.monthly.map((m) => m.revenue || 0));

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p className="text-muted">Platform-wide analytics and quick actions.</p>
      <div className="grid grid-4 mb-3">
        <Stat label="Hospitals" value={d.counts.hospitals} />
        <Stat label="Suppliers" value={d.counts.suppliers} />
        <Stat label="Equipment" value={d.counts.equipment} />
        <Stat label="Revenue (paid)" value={`₹${d.revenue.toLocaleString()}`} />
      </div>
      <div className="grid grid-2">
        <div className="card">
          <h3>Monthly revenue</h3>
          <div className="bars">
            {d.monthly.map((m, i) => {
              const h = Math.max(6, (m.revenue / max) * 140);
              return (
                <div key={i} style={{ flex: 1 }}>
                  <div className="bar" style={{ height: h }}><span>₹{Math.round(m.revenue).toLocaleString()}</span></div>
                  <div className="label">{MONTHS[m._id.m - 1]}</div>
                </div>
              );
            })}
            {d.monthly.length === 0 && <div className="text-muted">No revenue yet.</div>}
          </div>
        </div>
        <div className="card">
          <h3>Most rented equipment</h3>
          <table className="table">
            <thead><tr><th>Equipment</th><th>Rentals</th></tr></thead>
            <tbody>
              {d.mostRented.map((r) => (
                <tr key={r._id}><td>{r.equipment?.name}</td><td>{r.count}</td></tr>
              ))}
              {d.mostRented.length === 0 && <tr><td colSpan="2" className="text-muted">No rentals yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
