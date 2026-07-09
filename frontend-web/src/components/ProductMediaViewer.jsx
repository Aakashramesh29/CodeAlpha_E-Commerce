import React, { Suspense, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, ContactShadows, Html } from '@react-three/drei';

// ==========================================
// 1. 3D Model Viewer (GLTF/GLB)
// ==========================================
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
          <p className="text-slate-500 font-semibold mb-2">Interactive 3D Viewer temporarily unavailable.</p>
          <p className="text-red-500 text-xs break-all">{this.state.error?.message || "Unknown error"}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

function Loader() {
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center space-y-3">
        <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest whitespace-nowrap">Loading 3D Model</p>
      </div>
    </Html>
  );
}

function Model({ url }) {
  const { scene } = useGLTF(url);
  return (
    <group>
      <primitive object={scene} scale={1} position={[0, 0, 0]} />
    </group>
  );
}

function GLTFViewer({ url }) {
  return (
    <div className="w-full aspect-square md:aspect-video relative group bg-gradient-to-b from-slate-50 to-zinc-100">
      <div className="absolute top-4 right-4 z-10 opacity-60 group-hover:opacity-100 transition-opacity flex items-center gap-2 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm pointer-events-none">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-600">
          <path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path>
          <path d="M22 12A10 10 0 0 0 12 2v10z"></path>
        </svg>
        <span className="text-[10px] font-black uppercase tracking-wider text-slate-700">Drag to Rotate</span>
      </div>

      <ErrorBoundary>
        <Canvas shadows camera={{ position: [0, 0, 4], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 10, 5]} intensity={1.5} castShadow />
          <directionalLight position={[-5, 5, -5]} intensity={0.5} />
          
          <Suspense fallback={<Loader />}>
            <Model url={url} />
            <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
          </Suspense>

          <OrbitControls 
            enablePan={false} 
            enableZoom={true} 
            minDistance={2} 
            maxDistance={6}
            enableDamping={true} 
            dampingFactor={0.05} 
            autoRotate={false}
          />
        </Canvas>
      </ErrorBoundary>
    </div>
  );
}

// ==========================================
// 2. Interactive Image Sequence Viewer
// ==========================================
function SequenceViewer({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef(null);
  
  const handlePointerMove = (e) => {
    if (e.buttons !== 1) return; // Only rotate while dragging
    if (!containerRef.current) return;
    
    const { width, left } = containerRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    
    // Map the X coordinate across the width to an array index
    const progress = Math.max(0, Math.min(1, x / width));
    const index = Math.floor(progress * images.length);
    setCurrentIndex(Math.min(index, images.length - 1));
  };

  return (
    <div 
      ref={containerRef}
      className="w-full aspect-square md:aspect-video relative group cursor-ew-resize bg-white touch-none"
      onPointerMove={handlePointerMove}
    >
      <div className="absolute top-4 right-4 z-10 opacity-60 group-hover:opacity-100 transition-opacity flex items-center gap-2 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm pointer-events-none">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-600">
          <path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path>
          <path d="M22 12A10 10 0 0 0 12 2v10z"></path>
        </svg>
        <span className="text-[10px] font-black uppercase tracking-wider text-slate-700">Drag to Rotate</span>
      </div>

      <img 
        src={images[currentIndex]} 
        alt="Product View" 
        className="w-full h-full object-cover select-none pointer-events-none"
      />

      {/* Preload all images so scrubbing is instant */}
      <div className="hidden">
        {images.map((src, i) => (
          <img key={i} src={src} alt="preload" />
        ))}
      </div>
    </div>
  );
}

// ==========================================
// 3. Static Image Viewer
// ==========================================
function StaticViewer({ image }) {
  return (
    <div className="w-full aspect-square md:aspect-video bg-white">
      <img
        src={image}
        alt="Product"
        className="w-full h-full object-cover"
      />
    </div>
  );
}


// ==========================================
// Main Unified Component
// ==========================================
export default function ProductMediaViewer({ product }) {
  if (!product) return null;

  // 1. Detect 3D Model
  const modelUrl = product.modelUrl || (product.image?.match(/\.(glb|gltf)$/i) ? product.image : null);
  
  // 2. Detect Image Sequence
  const hasSequence = product.images && Array.isArray(product.images) && product.images.length > 1;

  return (
    <div className="w-full rounded-2xl overflow-hidden border border-zinc-200/50 shadow-soft relative bg-white">
      {modelUrl ? (
        <GLTFViewer url={modelUrl} />
      ) : hasSequence ? (
        <SequenceViewer images={product.images} />
      ) : (
        <StaticViewer image={product.image || 'https://via.placeholder.com/600'} />
      )}
    </div>
  );
}
