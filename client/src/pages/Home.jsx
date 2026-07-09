import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getModels } from '../api/client';
import ModelViewer from '../components/ModelViewer';
import ModelList from '../components/ModelList';

export default function Home() {
  const [models, setModels] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getModels()
      .then((data) => {
        setModels(data);
        if (data.length) setSelected(data[0]);
      })
      .catch(() => setError('Could not reach the server. Is the backend running?'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div>
          <span style={styles.eyebrow}>Studio</span>
          <h1 style={styles.title}>3D Model Gallery</h1>
        </div>
        <Link to="/admin" style={styles.adminLink}>
          Admin →
        </Link>
      </header>

      {loading && <p style={styles.muted}>Loading models…</p>}
      {error && <p style={{ color: 'var(--danger)' }}>{error}</p>}

      <ModelViewer url={selected?.fileUrl} name={selected?.name} />

      <div style={styles.listHeader}>
        <h3 style={{ fontSize: '0.95rem', fontWeight: 600 }}>All models</h3>
        <span style={styles.count}>{models.length}</span>
      </div>
      <ModelList models={models} selectedId={selected?._id} onSelect={setSelected} />
    </div>
  );
}

const styles = {
  page: {
    maxWidth: '980px',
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
    fontSize: '2.1rem',
    marginTop: '6px',
  },
  adminLink: {
    fontFamily: 'var(--mono)',
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    textDecoration: 'none',
  },
  muted: {
    color: 'var(--text-muted)',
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
