import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Play, Pause } from 'lucide-react';

type HospitalBedViewerId = 25 | 26 | 27 | 28 | 29;

const HOSPITAL_BED_FRAME_CONFIG: Record<HospitalBedViewerId, { angles: number[] }> = {
  25: { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  26: { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  27: { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  28: { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  29: { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
};

interface HospitalBedShowcaseProps {
  productId: HospitalBedViewerId;
  productName: string;
}

const HospitalBedShowcase: React.FC<HospitalBedShowcaseProps> = ({ productId, productName }) => {
  const { angles: ANGLES } = HOSPITAL_BED_FRAME_CONFIG[productId];
  const TOTAL_FRAMES = ANGLES.length;

  const [currentFrame, setCurrentFrame] = useState(0);
  const [isAutoSpinning, setIsAutoSpinning] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);
  const [allLoaded, setAllLoaded] = useState(false);

  const dragStartX = useRef<number>(0);
  const dragStartFrame = useRef<number>(0);
  const autoSpinRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const getImagePath = (angle: number) => {
    const deg = String(angle).padStart(3, '0');
    return `/assets/360/Products-${productId}-${deg}.jpg`;
  };

  useEffect(() => {
    setLoadedCount(0); setAllLoaded(false); setCurrentFrame(0);
    let loaded = 0;
    ANGLES.forEach(angle => {
      const img = new Image();
      img.onload = () => { loaded++; setLoadedCount(loaded); if (loaded === TOTAL_FRAMES) setAllLoaded(true); };
      img.onerror = () => { loaded++; setLoadedCount(loaded); if (loaded === TOTAL_FRAMES) setAllLoaded(true); };
      img.src = getImagePath(angle);
    });
  }, [productId]);

  useEffect(() => {
    if (isAutoSpinning && allLoaded && !isDragging) {
      autoSpinRef.current = setInterval(() => setCurrentFrame(f => (f + 1) % TOTAL_FRAMES), 80);
    } else { if (autoSpinRef.current) clearInterval(autoSpinRef.current); }
    return () => { if (autoSpinRef.current) clearInterval(autoSpinRef.current); };
  }, [isAutoSpinning, allLoaded, isDragging, TOTAL_FRAMES]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDragging(true); setIsAutoSpinning(false);
    dragStartX.current = e.clientX; dragStartFrame.current = currentFrame;
  }, [currentFrame]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    setCurrentFrame(((dragStartFrame.current - Math.round((e.clientX - dragStartX.current) / 12)) % TOTAL_FRAMES + TOTAL_FRAMES) % TOTAL_FRAMES);
  }, [isDragging, TOTAL_FRAMES]);

  const handleMouseUp = useCallback(() => setIsDragging(false), []);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setIsDragging(true); setIsAutoSpinning(false);
    dragStartX.current = e.touches[0].clientX; dragStartFrame.current = currentFrame;
  }, [currentFrame]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging) return;
    setCurrentFrame(((dragStartFrame.current - Math.round((e.touches[0].clientX - dragStartX.current) / 12)) % TOTAL_FRAMES + TOTAL_FRAMES) % TOTAL_FRAMES);
  }, [isDragging, TOTAL_FRAMES]);

  const handleTouchEnd = useCallback(() => setIsDragging(false), []);

  const progressPercent = (loadedCount / TOTAL_FRAMES) * 100;

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-lg overflow-hidden mb-16">

      {/* Header */}
      <div className="bg-gradient-to-r from-teal-500 to-teal-600 px-8 py-5 flex items-center justify-between">
        <div>
          <h2 className="text-white font-black text-xl">360° Product View</h2>
          <p className="text-teal-100 text-sm mt-1">{productName} — Interactive Viewer</p>
        </div>
        <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">360° View</span>
      </div>

      {/* Viewer */}
      <div
        ref={containerRef}
        className={`relative bg-gradient-to-br from-slate-50 to-teal-50/20 flex items-center justify-center overflow-hidden min-h-[420px] select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}
      >
        {/* Loading overlay */}
        {!allLoaded && (
          <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center z-10 gap-3">
            <div className="w-48 h-2 bg-slate-100 rounded-full overflow-hidden">
              <motion.div className="h-full bg-teal-500 rounded-full" animate={{ width: `${progressPercent}%` }} transition={{ duration: 0.2 }} />
            </div>
            <p className="text-xs text-slate-500 font-medium">Loading 360° view… {loadedCount}/{TOTAL_FRAMES}</p>
          </div>
        )}

        {/* Frames */}
        {ANGLES.map((angle, i) => (
          <img key={angle} src={getImagePath(angle)} alt={`${productName} at ${angle}°`}
            className={`absolute inset-0 w-full h-full object-contain p-8 transition-opacity duration-0 ${i === currentFrame ? 'opacity-100' : 'opacity-0'}`}
            draggable={false} />
        ))}

        {/* Drag hint */}
        {allLoaded && isAutoSpinning && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/30 text-white text-xs px-3 py-1.5 rounded-full pointer-events-none backdrop-blur-sm">
            <span>↔</span><span>Drag to rotate</span>
          </div>
        )}

        {/* Degree badge */}
        {allLoaded && (
          <div className="absolute top-3 right-3 bg-white/70 backdrop-blur-sm border border-slate-200 text-slate-600 text-xs font-bold px-2.5 py-1 rounded-full">
            {ANGLES[currentFrame]}°
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="px-6 py-4 border-t border-slate-100 bg-white">
        <div className="mb-3">
          <input type="range" min={0} max={TOTAL_FRAMES - 1} value={currentFrame}
            onChange={e => { setCurrentFrame(Number(e.target.value)); setIsAutoSpinning(false); }}
            className="w-full h-1.5 rounded-full appearance-none bg-slate-200 accent-teal-500 cursor-pointer" />
          <div className="flex justify-between text-xs text-slate-400 mt-1">
            <span>{ANGLES[0]}°</span>
            <span>{ANGLES[Math.floor(TOTAL_FRAMES / 2)]}°</span>
            <span>{ANGLES[TOTAL_FRAMES - 1]}°</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setIsAutoSpinning(v => !v)}
            className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full border transition-all ${isAutoSpinning ? 'bg-teal-500 text-white border-teal-500' : 'bg-white text-slate-600 border-slate-200 hover:border-teal-400'}`}>
            {isAutoSpinning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {isAutoSpinning ? 'Pause' : 'Auto-Spin'}
          </button>
          <button onClick={() => { setCurrentFrame(0); setIsAutoSpinning(false); }}
            className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full border border-slate-200 text-slate-600 hover:border-teal-400 transition-all">
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
          <span className="ml-auto text-xs text-slate-400">Frame {currentFrame + 1} / {TOTAL_FRAMES}</span>
        </div>
      </div>
    </div>
  );
};

export { HOSPITAL_BED_FRAME_CONFIG };
export type { HospitalBedViewerId };
export default HospitalBedShowcase;