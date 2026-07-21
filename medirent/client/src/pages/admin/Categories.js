import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';

export default function AdminCategories() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: '', description: '' });
  const toast = useToast();
  const load = () => api.get('/categories').then((r) => setItems(r.data.items));
  useEffect(() => { load(); }, []);
  const create = async (e) => {
    e.preventDefault();
    try { await api.post('/categories', form); setForm({ name: '', description: '' }); load(); toast.success('Created'); }
    catch (err) { toast.error('Failed'); }
  };
  const remove = async (id) => { if (!window.confirm('Delete?')) return; await api.delete(`/categories/${id}`); load(); };

  return (
    <div>
      <h1>Equipment Categories</h1>
      <div className="grid grid-2">
        <form className="card" onSubmit={create}>
          <h3>Add category</h3>
          <div className="form-group"><label>Name</label>
            <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
          <div className="form-group"><label>Description</label>
            <input className="form-control" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <button className="btn btn-primary">Create</button>
        </form>
        <div className="card">
          <h3>All categories</h3>
          <table className="table">
            <thead><tr><th>Name</th><th>Description</th><th></th></tr></thead>
            <tbody>
              {items.map((c) => (
                <tr key={c._id}>
                  <td>{c.name}</td><td className="text-sm text-muted">{c.description}</td>
                  <td className="right"><button className="btn btn-sm btn-danger" onClick={() => remove(c._id)}>Delete</button></td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan="3" className="text-muted">No categories.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
