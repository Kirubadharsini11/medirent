import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';

const STATUS_STYLE = {
  pending: 'badge-warn', approved: 'badge-info', rejected: 'badge-danger',
  out_for_delivery: 'badge-info', delivered: 'badge-info', active: 'badge-success',
  return_requested: 'badge-warn', completed: 'badge', cancelled: 'badge-danger',
};

export default function HospitalRentals() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const toast = useToast();

  const load = () => {
    setLoading(true);
    api.get('/rentals', { params: { status: filter || undefined } })
      .then((r) => setItems(r.data.items)).finally(() => setLoading(false));
  };
  useEffect(load, [filter]);

  const returnReq = async (id) => {
    const note = prompt('Any damage or notes for the return?') || '';
    await api.post(`/rentals/${id}/return`, { note });
    toast.success('Return requested');
    load();
  };
  const extend = async (id) => {
    const d = prompt('New end date (YYYY-MM-DD)');
    if (!d) return;
    await api.post(`/rentals/${id}/extend`, { newEndDate: d });
    toast.success('Rental extended');
    load();
  };

  return (
    <div>
      <div className="between mb-2">
        <h1>My Rentals</h1>
        <select className="form-control" style={{ maxWidth: 220 }} value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All statuses</option>
          {Object.keys(STATUS_STYLE).map((s) => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
        </select>
      </div>
      {loading ? <div className="center-loader"><div className="spinner" /></div>
        : (
          <table className="table">
            <thead><tr><th>Equipment</th><th>Provider</th><th>Dates</th><th>Total</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {items.map((r) => (
                <tr key={r._id}>
                  <td>{r.equipment?.name}</td>
                  <td>{r.owner?.organizationName || r.owner?.name}</td>
                  <td className="text-sm">{new Date(r.startDate).toLocaleDateString()} → {new Date(r.endDate).toLocaleDateString()}</td>
                  <td>₹{r.totalAmount?.toLocaleString()}</td>
                  <td><span className={`badge pill-status ${STATUS_STYLE[r.status] || ''}`}>{r.status.replace(/_/g, ' ')}</span></td>
                  <td className="right">
                    {['delivered', 'active'].includes(r.status) && (
                      <>
                        <button className="btn btn-sm" onClick={() => extend(r._id)}>Extend</button>{' '}
                        <button className="btn btn-sm btn-primary" onClick={() => returnReq(r._id)}>Return</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan="6" className="text-muted">No rentals yet.</td></tr>}
            </tbody>
          </table>
        )}
    </div>
  );
}
