import { useState } from 'react';
import { uploadModel } from '../api/client';

export default function AdminUploadForm({ onUploaded }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!file) {
      setError('Select a .glb file to continue');
      return;
    }
    if (!file.name.toLowerCase().endsWith('.glb')) {
      setError('Only .glb files are supported');
      return;
    }

    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('file', file);

    setUploading(true);
    try {
      const newModel = await uploadModel(formData);
      onUploaded(newModel);
      setName('');
      setDescription('');
      setFile(null);
      e.target.reset();
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={styles.header}>
        <span style={styles.eyebrow}>New asset</span>
        <h3 style={styles.title}>Upload model</h3>
      </div>
      <input
        type="text"
        placeholder="Model name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        style={styles.input}
      />
      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ ...styles.input, height: '64px', resize: 'vertical' }}
      />
      <label style={styles.fileLabel}>
        <span>{file ? file.name : 'Choose a .glb file'}</span>
        <input
          type="file"
          accept=".glb"
          onChange={(e) => setFile(e.target.files[0])}
          required
          style={{ display: 'none' }}
        />
      </label>
      {error && <p style={styles.error}>{error}</p>}
      <button type="submit" disabled={uploading} style={styles.button}>
        {uploading ? 'Uploading…' : 'Upload model'}
      </button>
    </form>
  );
}

const styles = {
  form: {
    background: 'var(--panel)',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    padding: '20px',
    marginBottom: '28px',
  },
  header: {
    marginBottom: '16px',
  },
  eyebrow: {
    fontFamily: 'var(--mono)',
    fontSize: '0.7rem',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: 'var(--accent)',
  },
  title: {
    fontSize: '1.1rem',
    marginTop: '4px',
  },
  input: {
    display: 'block',
    width: '100%',
    padding: '9px 12px',
    marginBottom: '12px',
  },
  fileLabel: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '9px 12px',
    marginBottom: '14px',
    border: '1px dashed var(--border)',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
  },
  error: {
    color: 'var(--danger)',
    fontSize: '0.85rem',
    marginBottom: '12px',
  },
  button: {
    padding: '10px 22px',
    background: 'var(--accent)',
    color: '#14171a',
    fontWeight: 600,
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};
