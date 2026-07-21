import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

function Stat({ label, value }) {
  return <div className="stat"><div className="label">{label}</div><div className="value">{value}</div></div>;
}

export default function SupplierDashboard() {
  const [d, setD] = useState(null);
  useEffect(() => { api.get('/analytics/supplier').then((r) => setD(r.data)); }, []);
  if (!d) return <div className="center-loader"><div className="spinner" /></div>;
  return (
    <div>
      <div className="between mb-2">
        <div>
          <h1>Supplier Dashboard</h1>
          <p className="text-muted">Your inventory, requests and revenue at a glance.</p>
        </div>
        <Link className="btn btn-primary" to="/supplier/inventory/new">+ Add equipment</Link>
      </div>
      <div className="grid grid-4">
        <Stat label="Inventory items" value={d.inventory} />
        <Stat label="Active rentals" value={d.activeRentals} />
        <Stat label="Pending approvals" value={d.pending} />
        <Stat label="Revenue paid" value={`₹${(d.revenue || 0).toLocaleString()}`} />
      </div>
    </div>
  );
}
