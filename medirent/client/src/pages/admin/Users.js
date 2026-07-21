import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';

export default function AdminUsers() {
  const [data, setData] = useState({ items: [], total: 0, page: 1, pages: 1 });
  const [filters, setFilters] = useState({ role: '', status: '', q: '', page: 1 });
  const toast = useToast();
  const load = () => {
    const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ''));
    api.get('/users', { params }).then((r) => setData(r.data));
  };
  useEffect(load, [filters]);
  const setStatus = async (id, status) => { await api.patch(`/users/${id}/status`, { status }); toast.success('Updated'); load(); };
  const remove = async (id) => { if (!window.confirm('Delete user?')) return; await api.delete(`/users/${id}`); toast.success('Deleted'); load(); };

  return (
    <div>
      <div className="between mb-2">
        <h1>Users</h1>
        <div className="row">
          <select className="form-control" value={filters.role} onChange={(e) => setFilters({ ...filters, role: e.target.value, page: 1 })}>
            <option value="">All roles</option><option value="hospital">Hospital</option><option value="supplier">Supplier</option><option value="admin">Admin</option>
          </select>
          <select className="form-control" value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value, page: 1 })}>
            <option value="">All statuses</option><option value="active">Active</option><option value="pending">Pending</option><option value="suspended">Suspended</option>
          </select>
          <input className="form-control" placeholder="Search…" value={filters.q} onChange={(e) => setFilters({ ...filters, q: e.target.value, page: 1 })} />
        </div>
      </div>
      <table className="table">
        <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Organization</th><th>Status</th><th></th></tr></thead>
        <tbody>
          {data.items.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td><td>{u.email}</td>
              <td><span className="badge">{u.role}</span></td>
              <td>{u.organizationName || '—'}</td>
              <td><span className={`badge ${u.status === 'active' ? 'badge-success' : u.status === 'suspended' ? 'badge-danger' : 'badge-warn'}`}>{u.status}</span></td>
              <td className="right">
                {u.status !== 'active' && <button className="btn btn-sm btn-primary" onClick={() => setStatus(u._id, 'active')}>Activate</button>}{' '}
                {u.status !== 'suspended' && <button className="btn btn-sm" onClick={() => setStatus(u._id, 'suspended')}>Suspend</button>}{' '}
                <button className="btn btn-sm btn-danger" onClick={() => remove(u._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {data.pages > 1 && (
        <div className="pagination">
          {Array.from({ length: data.pages }).map((_, i) => (
            <button key={i} className={filters.page === i + 1 ? 'active' : ''}
              onClick={() => setFilters({ ...filters, page: i + 1 })}>{i + 1}</button>
          ))}
        </div>
      )}
    </div>
  );
}
