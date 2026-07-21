import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="public-shell">
      <header className="public-nav">
        <div className="logo">
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: 'linear-gradient(135deg, var(--teal-500), var(--accent))',
            color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 700,
          }}>M</div>
          MediRent
        </div>
        <div className="row">
          <Link to="/login" className="btn btn-ghost">Sign in</Link>
          <Link to="/register" className="btn btn-primary">Get started</Link>
        </div>
      </header>

      <section className="hero">
        <h1>Connecting Hospitals. <span className="highlight">Maximizing Healthcare Resources.</span></h1>
        <p>
          MediRent is the centralized rental network for medical equipment — connecting
          hospitals, clinics, and suppliers in one place. Rent what you need. List what's idle.
          Powered by our unique <strong>Healthcare Equipment Exchange Network (HEEN)</strong>.
        </p>
        <div className="hero-cta">
          <Link to="/register" className="btn btn-primary">Create account</Link>
          <Link to="/login" className="btn btn-outline">I already have an account</Link>
        </div>
      </section>

      <section className="features">
        <div className="grid grid-3">
          <div className="feature card">
            <div className="icon">🩺</div>
            <h3>For Hospitals & Clinics</h3>
            <p>Search, request and track rentals for beds, ventilators, monitors and more — with clear pricing and delivery timelines.</p>
          </div>
          <div className="feature card">
            <div className="icon">📦</div>
            <h3>For Suppliers</h3>
            <p>Turn idle inventory into revenue. Manage requests, invoices and maintenance from a single dashboard.</p>
          </div>
          <div className="feature card">
            <div className="icon">🔁</div>
            <h3>HEEN Exchange</h3>
            <p>Hospitals rent idle equipment directly to other hospitals — reducing waste and expanding access to critical care.</p>
          </div>
        </div>
      </section>

      <footer style={{ padding: '2rem', textAlign: 'center', color: 'var(--muted)', borderTop: '1px solid var(--border)' }}>
        © {new Date().getFullYear()} MediRent · Connecting Hospitals. Maximizing Healthcare Resources.
      </footer>
    </div>
  );
}
