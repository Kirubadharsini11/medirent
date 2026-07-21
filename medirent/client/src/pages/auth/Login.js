import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const toast = useToast();
  const nav = useNavigate();
  const loc = useLocation();

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const u = await login(email, password);
      toast.success(`Welcome back, ${u.name}`);
      const dest = loc.state?.from?.pathname || `/${u.role === 'admin' ? 'admin' : u.role}`;
      nav(dest, { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally { setBusy(false); }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-side">
        <div>
          <div style={{ fontWeight: 700, fontSize: '1.4rem' }}>MediRent</div>
          <div style={{ opacity: .7, fontSize: '.9rem' }}>Connecting Hospitals. Maximizing Resources.</div>
        </div>
        <div>
          <h2 style={{ color: '#fff' }}>Rent, share, and manage medical equipment — in one platform.</h2>
          <p style={{ color: 'rgba(255,255,255,.75)' }}>
            Hospitals, clinics, and suppliers. Real-time inventory, rental tracking, HEEN exchange,
            invoices and maintenance — everything a modern healthcare rental network needs.
          </p>
        </div>
        <div style={{ opacity: .5, fontSize: '.8rem' }}>© {new Date().getFullYear()} MediRent</div>
      </div>
      <div className="auth-form">
        <div className="box">
          <h1>Sign in</h1>
          <p className="text-muted mb-2">Welcome back. Use your credentials to continue.</p>
          <form onSubmit={submit}>
            <div className="form-group">
              <label>Email</label>
              <input className="form-control" type="email" value={email}
                onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input className="form-control" type="password" value={password}
                onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
            </div>
            <button className="btn btn-primary" style={{ width: '100%' }} disabled={busy}>
              {busy ? <span className="spinner spinner-inline" /> : 'Sign in'}
            </button>
          </form>
          <div className="between mt-2 text-sm">
            <Link to="/forgot">Forgot password?</Link>
            <Link to="/register">Create account</Link>
          </div>
          <div className="mt-3 text-xs text-muted">
            Demo: <b>hospital@medirent.io / Hospital@1</b>, <b>supplier@medirent.io / Supplier@1</b>, <b>admin@medirent.io / Admin@123</b>
          </div>
        </div>
      </div>
    </div>
  );
}
