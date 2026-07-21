import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';

const NEXT = {
  pending:          ['approved', 'rejected'],
  approved:         ['out_for_delivery'],
  out_for_delivery: ['delivered'],
  delivered:        ['active'],
  active:           ['completed'],
  return_requested: ['completed'],
};

export default function SupplierRentals() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();
  const load = () => {
    setLoading(true);
    api.get('/rentals').then((r) => setItems(r.data.items)).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const setStatus = async (id, status) => {
    try { await api.patch(`/rentals/${id}/status`, { status }); toast.success('Updated'); load(); }
    catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  return (
    <div>
      <h1>Rental Requests</h1>
      {loading ? <div className="center-loader"><div className="spinner" /></div> : (
        <table className="table">
          <thead><tr><th>Equipment</th><th>Hospital</th><th>Dates</th><th>Qty</th><th>Total</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {items.map((r) => (
              <tr key={r._id}>
                <td>{r.equipment?.name}</td>
                <td>{r.renter?.organizationName || r.renter?.name}</td>
                <td className="text-sm">{new Date(r.startDate).toLocaleDateString()} → {new Date(r.endDate).toLocaleDateString()}</td>
                <td>{r.quantity}</td>
                <td>₹{r.totalAmount?.toLocaleString()}</td>
                <td><span className="badge pill-status">{r.status.replace(/_/g, ' ')}</span></td>
                <td className="right">
                  {(NEXT[r.status] || []).map((s) => (
                    <button key={s} className={`btn btn-sm ${s === 'rejected' ? 'btn-danger' : 'btn-primary'}`}
                      style={{ marginLeft: 4 }} onClick={() => setStatus(r._id, s)}>
                      {s.replace(/_/g, ' ')}
                    </button>
                  ))}
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan="7" className="text-muted">No requests yet.</td></tr>}
          </tbody>
        </table>
      )}
    </div>
  );
}
