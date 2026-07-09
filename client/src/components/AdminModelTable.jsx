import { useState } from 'react';
import { updateModel, deleteModel } from '../api/client';

export default function AdminModelTable({ models, onChange }) {
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editDesc, setEditDesc] = useState('');

  function startEdit(model) {
    setEditingId(model._id);
    setEditName(model.name);
    setEditDesc(model.description || '');
  }

  async function saveEdit(id) {
    const updated = await updateModel(id, { name: editName, description: editDesc });
    onChange((prev) => prev.map((m) => (m._id === id ? updated : m)));
    setEditingId(null);
  }

  async function handleDelete(id) {
    if (!confirm('Delete this model? This cannot be undone.')) return;
    await deleteModel(id);
    onChange((prev) => prev.filter((m) => m._id !== id));
  }

  if (!models.length) {
    return (
      <div style={styles.empty}>
        <p style={{ margin: 0 }}>No models uploaded yet.</p>
      </div>
    );
  }

  return (
    <div style={styles.tableWrap}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Description</th>
            <th style={styles.th}>Size</th>
            <th style={{ ...styles.th, textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {models.map((model) => (
            <tr key={model._id}>
              {editingId === model._id ? (
                <>
                  <td style={styles.td}>
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      style={styles.editInput}
                    />
                  </td>
                  <td style={styles.td}>
                    <input
                      value={editDesc}
                      onChange={(e) => setEditDesc(e.target.value)}
                      style={styles.editInput}
                    />
                  </td>
                  <td style={styles.td}>
                    <span style={styles.mono}>
                      {(model.sizeInBytes / (1024 * 1024)).toFixed(2)} MB
                    </span>
                  </td>
                  <td style={{ ...styles.td, textAlign: 'right' }}>
                    <button onClick={() => saveEdit(model._id)} style={styles.linkBtnAccent}>
                      Save
                    </button>
                    <button onClick={() => setEditingId(null)} style={styles.linkBtn}>
                      Cancel
                    </button>
                  </td>
                </>
              ) : (
                <>
                  <td style={styles.td}>{model.name}</td>
                  <td style={{ ...styles.td, color: 'var(--text-muted)' }}>
                    {model.description || '—'}
                  </td>
                  <td style={styles.td}>
                    <span style={styles.mono}>
                      {(model.sizeInBytes / (1024 * 1024)).toFixed(2)} MB
                    </span>
                  </td>
                  <td style={{ ...styles.td, textAlign: 'right' }}>
                    <button onClick={() => startEdit(model)} style={styles.linkBtn}>
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(model._id)}
                      style={styles.linkBtnDanger}
                    >
                      Delete
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  tableWrap: {
    background: 'var(--panel)',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    overflow: 'hidden',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    textAlign: 'left',
    padding: '12px 16px',
    fontFamily: 'var(--mono)',
    fontSize: '0.7rem',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color: 'var(--text-muted)',
    borderBottom: '1px solid var(--border)',
  },
  td: {
    padding: '12px 16px',
    borderBottom: '1px solid var(--border)',
    fontSize: '0.9rem',
  },
  mono: {
    fontFamily: 'var(--mono)',
    fontSize: '0.78rem',
    color: 'var(--text-muted)',
  },
  editInput: {
    padding: '6px 8px',
    width: '100%',
  },
  linkBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    fontSize: '0.85rem',
    marginLeft: '14px',
    padding: 0,
  },
  linkBtnAccent: {
    background: 'none',
    border: 'none',
    color: 'var(--accent-2)',
    cursor: 'pointer',
    fontSize: '0.85rem',
    padding: 0,
  },
  linkBtnDanger: {
    background: 'none',
    border: 'none',
    color: 'var(--danger)',
    cursor: 'pointer',
    fontSize: '0.85rem',
    marginLeft: '14px',
    padding: 0,
  },
  empty: {
    border: '1px dashed var(--border)',
    borderRadius: '10px',
    padding: '32px',
    textAlign: 'center',
    color: 'var(--text-muted)',
  },
};
