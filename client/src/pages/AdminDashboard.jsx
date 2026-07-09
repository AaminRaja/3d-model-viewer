import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getModels } from '../api/client';
import AdminUploadForm from '../components/AdminUploadForm';
import AdminModelTable from '../components/AdminModelTable';

export default function AdminDashboard() {
  const [models, setModels] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('adminToken')) {
      navigate('/admin');
      return;
    }
    getModels().then(setModels);
  }, [navigate]);

  function handleLogout() {
    localStorage.removeItem('adminToken');
    navigate('/admin');
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div>
          <span style={styles.eyebrow}>Studio</span>
          <h1 style={styles.title}>Admin dashboard</h1>
        </div>
        <div style={styles.headerActions}>
          <Link to="/" style={styles.navLink}>
            View gallery
          </Link>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Log out
          </button>
        </div>
      </header>

      <AdminUploadForm onUploaded={(newModel) => setModels((prev) => [newModel, ...prev])} />

      <div style={styles.listHeader}>
        <h3 style={{ fontSize: '0.95rem', fontWeight: 600 }}>Manage models</h3>
        <span style={styles.count}>{models.length}</span>
      </div>
      <AdminModelTable models={models} onChange={setModels} />
    </div>
  );
}

const styles = {
  page: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '32px 24px 64px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: '28px',
  },
  eyebrow: {
    fontFamily: 'var(--mono)',
    fontSize: '0.72rem',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: 'var(--accent)',
  },
  title: {
    fontSize: '1.8rem',
    marginTop: '6px',
  },
  headerActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  navLink: {
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    textDecoration: 'none',
  },
  logoutBtn: {
    background: 'none',
    border: '1px solid var(--border)',
    color: 'var(--text)',
    padding: '7px 14px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.85rem',
  },
  listHeader: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '8px',
    margin: '32px 0 14px',
  },
  count: {
    fontFamily: 'var(--mono)',
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
  },
};
