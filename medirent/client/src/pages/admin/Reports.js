import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function AdminReports() {
  const [d, setD] = useState(null);
  useEffect(() => { api.get('/analytics/admin').then((r) => setD(r.data)); }, []);
  if (!d) return <div className="center-loader"><div className="spinner" /></div>;
  return (
    <div>
      <h1>Reports</h1>
      <div className="grid grid-2">
        <div className="card">
          <h3>Monthly rentals</h3>
          <table className="table">
            <thead><tr><th>Month</th><th>Rentals</th><th>Revenue (billed)</th></tr></thead>
            <tbody>
              {d.monthly.map((m, i) => (
                <tr key={i}><td>{m._id.m}/{m._id.y}</td><td>{m.count}</td><td>₹{Math.round(m.revenue).toLocaleString()}</td></tr>
              ))}
              {d.monthly.length === 0 && <tr><td colSpan="3" className="text-muted">No data.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="card">
          <h3>Utilization / Top equipment</h3>
          <table className="table">
            <thead><tr><th>Equipment</th><th>Rentals</th></tr></thead>
            <tbody>{d.mostRented.map((r) => <tr key={r._id}><td>{r.equipment?.name}</td><td>{r.count}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
