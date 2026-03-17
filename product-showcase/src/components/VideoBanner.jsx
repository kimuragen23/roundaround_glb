import { useRef, useEffect } from 'react';

export default function VideoBanner() {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <section className="video-banner">
      <video
        ref={videoRef}
        src="/products.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="banner-video"
      />
      <div className="banner-overlay">
        <h1 className="banner-title">Round Around</h1>
        <p className="banner-subtitle">자연에서 영감을 받은 프리미엄 디퓨저</p>
        <div className="scroll-indicator">
          <span>스크롤하여 제품 보기</span>
          <div className="scroll-arrow">↓</div>
        </div>
      </div>
    </section>
  );
}
