import { useEffect, useState } from 'react';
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
      .catch(() => setError('Failed to load models. Is the backend running?'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>3D Model Gallery</h1>

      {loading && <p>Loading models...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <ModelViewer url={selected?.fileUrl} />

      <h3 style={{ marginTop: '24px' }}>All Models</h3>
      <ModelList models={models} selectedId={selected?._id} onSelect={setSelected} />
    </div>
  );
}
