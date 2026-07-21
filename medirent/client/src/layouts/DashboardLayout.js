import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NAV = {
  hospital: [
    { section: 'Overview' },
    { to: '/hospital', label: 'Dashboard', icon: '📊', end: true },
    { to: '/hospital/equipment', label: 'Browse Equipment', icon: '🩺' },
    { to: '/hospital/rentals', label: 'My Rentals', icon: '📦' },
    { to: '/hospital/invoices', label: 'Invoices', icon: '💳' },
    { section: 'HEEN Exchange' },
    { to: '/hospital/heen', label: 'Exchange Network', icon: '🔁' },
    { to: '/hospital/heen/mine', label: 'My Idle Listings', icon: '🏷️' },
    { section: 'Account' },
    { to: '/hospital/notifications', label: 'Notifications', icon: '🔔' },
    { to: '/hospital/profile', label: 'Profile', icon: '👤' },
  ],
  supplier: [
    { section: 'Overview' },
    { to: '/supplier', label: 'Dashboard', icon: '📊', end: true },
    { to: '/supplier/inventory', label: 'Inventory', icon: '📦' },
    { to: '/supplier/rentals', label: 'Rental Requests', icon: '📝' },
    { to: '/supplier/maintenance', label: 'Maintenance', icon: '🛠️' },
    { section: 'Account' },
    { to: '/supplier/notifications', label: 'Notifications', icon: '🔔' },
    { to: '/supplier/profile', label: 'Profile', icon: '👤' },
  ],
  admin: [
    { section: 'Overview' },
    { to: '/admin', label: 'Dashboard', icon: '📊', end: true },
    { to: '/admin/users', label: 'Users', icon: '👥' },
    { to: '/admin/categories', label: 'Categories', icon: '🗂️' },
    { to: '/admin/reports', label: 'Reports', icon: '📈' },
    { section: 'Account' },
    { to: '/admin/notifications', label: 'Notifications', icon: '🔔' },
    { to: '/admin/profile', label: 'Profile', icon: '👤' },
  ],
};

export default function DashboardLayout({ role }) {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const items = NAV[role] || [];
  const initials = (user?.name || '?').split(' ').map((s) => s[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">M</div>
          <div>
            <div className="brand-name">MediRent</div>
            <div className="brand-tag">Healthcare Rentals</div>
          </div>
        </div>
        <nav className="side-nav">
          {items.map((it, i) =>
            it.section
              ? <div key={i} className="side-section">{it.section}</div>
              : (
                <NavLink key={i} to={it.to} end={it.end} onClick={() => setOpen(false)}>
                  <span>{it.icon}</span> {it.label}
                </NavLink>
              )
          )}
          <div style={{ marginTop: '1.5rem' }}>
            <button className="btn btn-ghost" style={{ color: '#fff' }} onClick={() => { logout(); nav('/'); }}>
              🚪 Sign out
            </button>
          </div>
        </nav>
      </aside>

      <div className="main">
        <header className="topbar">
          <button className="btn btn-ghost" style={{ display: 'none' }} onClick={() => setOpen(!open)}>☰</button>
          <div style={{ fontWeight: 600, color: 'var(--slate-700)', textTransform: 'capitalize' }}>{role} portal</div>
          <div className="search"><input placeholder="Search equipment, rentals, invoices…" /></div>
          <div className="user">
            <div className="avatar">{initials}</div>
            <div style={{ lineHeight: 1.1 }}>
              <div style={{ fontWeight: 600, fontSize: '.9rem' }}>{user?.name}</div>
              <div className="text-xs text-muted">{user?.organizationName || user?.email}</div>
            </div>
          </div>
        </header>
        <main className="content"><Outlet /></main>
      </div>
    </div>
  );
}
