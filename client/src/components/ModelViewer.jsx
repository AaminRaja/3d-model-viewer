import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, useGLTF, Html } from '@react-three/drei';

// Renders the actual GLB scene graph once loaded
function GlbModel({ url }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

function Loader() {
  return <Html center>Loading model...</Html>;
}

export default function ModelViewer({ url }) {
  if (!url) {
    return (
      <div style={styles.placeholder}>
        <p>Select a model to view it here</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <Canvas camera={{ position: [3, 2, 3], fov: 50 }}>
        <Suspense fallback={<Loader />}>
          <Stage environment="city" intensity={0.6}>
            <GlbModel url={url} />
          </Stage>
        </Suspense>
        <OrbitControls makeDefault autoRotate autoRotateSpeed={1} />
      </Canvas>
    </div>
  );
}

const styles = {
  container: {
    width: '100%',
    height: '500px',
    background: '#1a1a1a',
    borderRadius: '8px',
    overflow: 'hidden',
  },
  placeholder: {
    width: '100%',
    height: '500px',
    background: '#f0f0f0',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#888',
  },
};
