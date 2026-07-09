import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, useGLTF, Html } from '@react-three/drei';

function GlbModel({ url }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

function Loader() {
  return <Html center style={{ color: 'var(--text-muted)', fontFamily: 'var(--mono)', fontSize: '0.8rem' }}>Loading model…</Html>;
}

export default function ModelViewer({ url, name }) {
  return (
    <div style={styles.stage}>
      <div style={styles.glow} />
      {url ? (
        <Canvas camera={{ position: [3, 2, 3], fov: 50 }} style={{ position: 'relative', zIndex: 1 }}>
          <Suspense fallback={<Loader />}>
            <Stage environment="city" intensity={0.5} shadows={false}>
              <GlbModel url={url} />
            </Stage>
          </Suspense>
          <OrbitControls makeDefault autoRotate autoRotateSpeed={1.2} />
        </Canvas>
      ) : (
        <p style={styles.placeholderText}>Select a model below to bring it on stage</p>
      )}
      {name && <div style={styles.tag}>{name}</div>}
    </div>
  );
}

const styles = {
  stage: {
    position: 'relative',
    width: '100%',
    height: '480px',
    background: 'var(--panel)',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
    inset: 0,
    background:
      'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(232,163,61,0.16), transparent 70%)',
    pointerEvents: 'none',
  },
  placeholderText: {
    color: 'var(--text-muted)',
    fontSize: '0.9rem',
  },
  tag: {
    position: 'absolute',
    left: '16px',
    bottom: '16px',
    fontFamily: 'var(--mono)',
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    background: 'rgba(20,23,26,0.7)',
    padding: '4px 10px',
    borderRadius: '4px',
    border: '1px solid var(--border)',
  },
};
