import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Html } from '@react-three/drei';
import ProductModel from './ProductModel';

const products = [
  {
    id: 1, url: '/p1.glb',
    name: 'Round Around\n디퓨저 No.1',
    desc: '사막의 따뜻한 향기를 담은\n클래식 라인 디퓨저',
    tag: 'CLASSIC',
    bg: 'linear-gradient(160deg, #eef6f1 0%, #e4f0ea 60%, #edf4f8 100%)',
    accent: '#4a8c6e',
  },
  {
    id: 2, url: '/p2.glb',
    name: 'Round Around\n디퓨저 No.2',
    desc: '열대 우림의 싱그러운\n녹색 에너지를 품은 디퓨저',
    tag: 'NATURE',
    bg: 'linear-gradient(160deg, #eaf3ec 0%, #dceee3 60%, #e8f3ee 100%)',
    accent: '#3d8060',
  },
  {
    id: 3, url: '/p3.glb',
    name: 'Round Around\n디퓨저 No.3',
    desc: '부드러운 꽃향기가 은은하게\n퍼지는 플로럴 라인 디퓨저',
    tag: 'FLORAL',
    bg: 'linear-gradient(160deg, #f3f0f8 0%, #ece8f4 60%, #f0eef8 100%)',
    accent: '#7a6aaa',
  },
  {
    id: 4, url: '/p4.glb',
    name: 'Round Around\n디퓨저 No.4',
    desc: '미니멀한 디자인에\n깊은 우드 향을 담은 디퓨저',
    tag: 'WOODY',
    bg: 'linear-gradient(160deg, #f5f1ec 0%, #ede5d8 60%, #f0ece6 100%)',
    accent: '#8a6840',
  },
];

function Loader() {
  return (
    <Html center>
      <div className="canvas-loader">로딩 중...</div>
    </Html>
  );
}

function ProductSection({ product }) {
  return (
    <div className="ps-section" style={{ background: product.bg }}>

      {/* 좌상단: 번호 */}
      <div className="ps-top-left">
        <span className="ps-number">0{product.id}</span>
        <span className="ps-tag" style={{ color: product.accent, borderColor: product.accent }}>
          {product.tag}
        </span>
      </div>

      {/* 우상단: 컬렉션 */}
      <div className="ps-top-right">
        <span className="ps-collection">Round Around — 2026</span>
      </div>

      {/* 풀스크린 3D 캔버스 */}
      <div className="ps-canvas">
        <Canvas camera={{ position: [0, 0.2, 6.5], fov: 40 }} shadows>
          <ambientLight intensity={1.4} />
          <directionalLight position={[5, 8, 5]} intensity={1.6} castShadow />
          <directionalLight position={[-4, 4, -4]} intensity={0.5} />
          <Suspense fallback={<Loader />}>
            <ProductModel url={product.url} rotation={[0.18, 0, 0.08]} position={[0, -1.2, 0]} />
            <ContactShadows
              position={[0, -1.22, 0]}
              opacity={0.18}
              scale={9}
              blur={4}
              far={3}
            />
            <Environment preset="apartment" />
          </Suspense>
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            autoRotate
            autoRotateSpeed={1.6}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 1.9}
          />
        </Canvas>
      </div>

      {/* 좌하단: 제품명 */}
      <div className="ps-bottom-left">
        <h2 className="ps-name">
          {product.name.split('\n').map((line, i) => (
            <span key={i}>{line}{i === 0 && <br />}</span>
          ))}
        </h2>
      </div>

      {/* 우하단: 설명 */}
      <div className="ps-bottom-right">
        <p className="ps-desc">
          {product.desc.split('\n').map((line, i) => (
            <span key={i}>{line}{i === 0 && <br />}</span>
          ))}
        </p>
        <span className="ps-hint">↻ 드래그하여 360° 회전</span>
      </div>

    </div>
  );
}

export default function ProductShowcase() {
  return (
    <section id="products">
      {products.map((product) => (
        <ProductSection key={product.id} product={product} />
      ))}
    </section>
  );
}

