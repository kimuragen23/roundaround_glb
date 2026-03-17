import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';

export default function ProductModel({ url, position = [0, 0, 0], rotation = [0.3, 0, 0.15] }) {
  const { scene } = useGLTF(url);
  const groupRef = useRef();

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      <primitive object={scene.clone()} scale={1.4} />
    </group>
  );
}
