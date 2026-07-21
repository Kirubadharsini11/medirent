import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

function Stat({ label, value, delta }) {
  return (
    <div className="stat"><div className="label">{label}</div>
      <div className="value">{value}</div>
      {delta && <div className="delta">{delta}</div>}
    </div>
  );
}

export default function HospitalDashboard() {
  const [d, setD] = useState(null);
  useEffect(() => { api.get('/analytics/hospital').then((r) => setD(r.data)); }, []);
  if (!d) return <div className="center-loader"><div className="spinner" /></div>;

  return (
    <div>
      <div className="between mb-2">
        <div>
          <h1>Hospital Dashboard</h1>
          <p className="text-muted">Overview of your rentals, invoices, and upcoming returns.</p>
        </div>
        <Link to="/hospital/equipment" className="btn btn-primary">Browse equipment</Link>
      </div>

      <div className="grid grid-4 mb-3">
        <Stat label="Active rentals" value={d.active} />
        <Stat label="Pending requests" value={d.pending} />
        <Stat label="Upcoming returns" value={d.upcoming.length} />
        <Stat label="Total paid" value={`₹${(d.spending || 0).toLocaleString()}`} />
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3>Upcoming return dates</h3>
          {d.upcoming.length === 0
            ? <div className="text-muted">No upcoming returns.</div>
            : (
              <table className="table">
                <thead><tr><th>Equipment</th><th>Return by</th></tr></thead>
                <tbody>
                  {d.upcoming.map((r) => (
                    <tr key={r._id}>
                      <td>{r.equipment?.name}</td>
                      <td>{new Date(r.endDate).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
        </div>
        <div className="card">
          <h3>Quick actions</h3>
          <div className="grid" style={{ gap: '.5rem' }}>
            <Link className="btn" to="/hospital/equipment">🩺 Search catalog</Link>
            <Link className="btn" to="/hospital/rentals">📦 View my rentals</Link>
            <Link className="btn" to="/hospital/heen">🔁 Browse HEEN exchange</Link>
            <Link className="btn" to="/hospital/heen/mine">🏷️ List idle equipment</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
