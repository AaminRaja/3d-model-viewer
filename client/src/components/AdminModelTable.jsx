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

  return (
    <table style={styles.table}>
      <thead>
        <tr>
          <th style={styles.th}>Name</th>
          <th style={styles.th}>Description</th>
          <th style={styles.th}>Size (MB)</th>
          <th style={styles.th}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {models.map((model) => (
          <tr key={model._id}>
            {editingId === model._id ? (
              <>
                <td style={styles.td}>
                  <input value={editName} onChange={(e) => setEditName(e.target.value)} />
                </td>
                <td style={styles.td}>
                  <input value={editDesc} onChange={(e) => setEditDesc(e.target.value)} />
                </td>
                <td style={styles.td}>{(model.sizeInBytes / (1024 * 1024)).toFixed(2)}</td>
                <td style={styles.td}>
                  <button onClick={() => saveEdit(model._id)}>Save</button>
                  <button onClick={() => setEditingId(null)}>Cancel</button>
                </td>
              </>
            ) : (
              <>
                <td style={styles.td}>{model.name}</td>
                <td style={styles.td}>{model.description}</td>
                <td style={styles.td}>{(model.sizeInBytes / (1024 * 1024)).toFixed(2)}</td>
                <td style={styles.td}>
                  <button onClick={() => startEdit(model)}>Edit</button>
                  <button onClick={() => handleDelete(model._id)} style={{ color: 'red' }}>
                    Delete
                  </button>
                </td>
              </>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const styles = {
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    background: '#fff',
  },
  th: {
    textAlign: 'left',
    padding: '10px',
    borderBottom: '2px solid #eee',
  },
  td: {
    padding: '10px',
    borderBottom: '1px solid #eee',
  },
};
