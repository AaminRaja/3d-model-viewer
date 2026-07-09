export default function ModelList({ models, selectedId, onSelect }) {
  if (!models.length) {
    return (
      <div style={styles.empty}>
        <p style={{ margin: 0 }}>No models yet.</p>
        <p style={{ margin: '4px 0 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          Upload one from the admin dashboard to see it here.
        </p>
      </div>
    );
  }

  return (
    <div style={styles.grid}>
      {models.map((model) => {
        const active = selectedId === model._id;
        return (
          <div
            key={model._id}
            onClick={() => onSelect(model)}
            style={{
              ...styles.card,
              borderColor: active ? 'var(--accent)' : 'var(--border)',
              background: active ? 'var(--panel-raised)' : 'var(--panel)',
            }}
          >
            <span style={styles.tick} />
            <span style={{ ...styles.tick, ...styles.tickRight }} />
            <h4 style={styles.name}>{model.name}</h4>
            {model.description && <p style={styles.desc}>{model.description}</p>}
            <span style={styles.size}>
              {(model.sizeInBytes / (1024 * 1024)).toFixed(2)} MB
            </span>
          </div>
        );
      })}
    </div>
  );
}

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
    gap: '12px',
  },
  card: {
    position: 'relative',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    padding: '14px 14px 12px',
    cursor: 'pointer',
    transition: 'border-color 0.15s ease, background 0.15s ease',
  },
  tick: {
    position: 'absolute',
    top: '8px',
    left: '8px',
    width: '6px',
    height: '6px',
    borderTop: '1px solid var(--text-muted)',
    borderLeft: '1px solid var(--text-muted)',
    opacity: 0.5,
  },
  tickRight: {
    left: 'auto',
    right: '8px',
    borderLeft: 'none',
    borderRight: '1px solid var(--text-muted)',
  },
  name: {
    fontSize: '0.95rem',
    fontWeight: 600,
    margin: '4px 0 4px',
  },
  desc: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    margin: '0 0 10px',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  size: {
    fontFamily: 'var(--mono)',
    fontSize: '0.72rem',
    color: 'var(--text-muted)',
  },
  empty: {
    border: '1px dashed var(--border)',
    borderRadius: '8px',
    padding: '32px',
    textAlign: 'center',
  },
};
