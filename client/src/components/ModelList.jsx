export default function ModelList({ models, selectedId, onSelect }) {
  if (!models.length) {
    return <p style={{ color: '#888' }}>No models uploaded yet.</p>;
  }

  return (
    <div style={styles.grid}>
      {models.map((model) => (
        <div
          key={model._id}
          onClick={() => onSelect(model)}
          style={{
            ...styles.card,
            border:
              selectedId === model._id ? '2px solid #4f46e5' : '2px solid transparent',
          }}
        >
          <h4 style={{ margin: '0 0 4px' }}>{model.name}</h4>
          {model.description && (
            <p style={styles.desc}>{model.description}</p>
          )}
          <span style={styles.size}>
            {(model.sizeInBytes / (1024 * 1024)).toFixed(2)} MB
          </span>
        </div>
      ))}
    </div>
  );
}

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '12px',
  },
  card: {
    background: '#fff',
    borderRadius: '8px',
    padding: '12px',
    cursor: 'pointer',
    boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
    transition: 'border-color 0.2s',
  },
  desc: {
    fontSize: '0.85rem',
    color: '#666',
    margin: '0 0 8px',
  },
  size: {
    fontSize: '0.75rem',
    color: '#aaa',
  },
};
