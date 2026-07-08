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
      setError('Please select a .glb file');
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
      <h3>Upload New Model</h3>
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
        style={{ ...styles.input, height: '60px' }}
      />
      <input
        type="file"
        accept=".glb"
        onChange={(e) => setFile(e.target.files[0])}
        required
        style={{ marginBottom: '12px' }}
      />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button type="submit" disabled={uploading} style={styles.button}>
        {uploading ? 'Uploading...' : 'Upload Model'}
      </button>
    </form>
  );
}

const styles = {
  form: {
    background: '#fff',
    padding: '16px',
    borderRadius: '8px',
    marginBottom: '24px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
  },
  input: {
    display: 'block',
    width: '100%',
    padding: '8px',
    marginBottom: '12px',
    boxSizing: 'border-box',
  },
  button: {
    padding: '10px 20px',
    background: '#4f46e5',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};
