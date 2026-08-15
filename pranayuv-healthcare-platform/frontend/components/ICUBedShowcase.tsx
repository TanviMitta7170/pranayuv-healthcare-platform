import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronUp, ChevronDown, ChevronRight, RotateCcw, Play, Pause,
  ArrowUpFromLine, Minus, ArrowUpDown, TriangleRight, Footprints, Shield
} from 'lucide-react';
import {
  BackRestAnimation,
  KneeRestAnimation,
  HeightAnimation,
  TrendelenburgAnimation,
  LegRestAnimation,
  SideRailingsAnimation,
} from './Icubedanimations';

interface BedFeature {
  title: string;
  description: string;
  icon: React.ReactNode;
  animation: React.FC;
  available: boolean;
}

interface ICUBedShowcaseProps {
  description: string;
  productName: string;
  productId?: number;
}

// ── Per-product frame config ──────────────────────────────────────────────
// To add a new product: just add one line here. No type changes needed.
const PRODUCT_FRAME_CONFIG: Record<number, { angles: number[] }> = {
  1:  { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  2:  { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  3:  { angles: Array.from({ length: 12 }, (_, i) => i * 15) },
  4:  { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  5:  { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  6:  { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  7:  { angles: Array.from({ length: 12 }, (_, i) => i * 15) },
  8:  { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  9:  { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  10: { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  11: { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  12: { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  13: { angles: Array.from({ length: 12 }, (_, i) => i * 15) },
  14: { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  15: { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  16: { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  17: { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  18: { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  19: { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  20: { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
};

export { PRODUCT_FRAME_CONFIG };

interface Viewer360Props {
  productId: number;
  productName: string;
}

const Viewer360: React.FC<Viewer360Props> = ({ productId, productName }) => {
  const config = PRODUCT_FRAME_CONFIG[productId];
  const ANGLES = config?.angles ?? Array.from({ length: 24 }, (_, i) => i * 15);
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

  const handleMouseDown = useCallback((e: React.MouseEvent) => { setIsDragging(true); setIsAutoSpinning(false); dragStartX.current = e.clientX; dragStartFrame.current = currentFrame; }, [currentFrame]);
  const handleMouseMove = useCallback((e: React.MouseEvent) => { if (!isDragging) return; setCurrentFrame(((dragStartFrame.current - Math.round((e.clientX - dragStartX.current) / 12)) % TOTAL_FRAMES + TOTAL_FRAMES) % TOTAL_FRAMES); }, [isDragging, TOTAL_FRAMES]);
  const handleMouseUp = useCallback(() => setIsDragging(false), []);
  const handleTouchStart = useCallback((e: React.TouchEvent) => { setIsDragging(true); setIsAutoSpinning(false); dragStartX.current = e.touches[0].clientX; dragStartFrame.current = currentFrame; }, [currentFrame]);
  const handleTouchMove = useCallback((e: React.TouchEvent) => { if (!isDragging) return; setCurrentFrame(((dragStartFrame.current - Math.round((e.touches[0].clientX - dragStartX.current) / 12)) % TOTAL_FRAMES + TOTAL_FRAMES) % TOTAL_FRAMES); }, [isDragging, TOTAL_FRAMES]);
  const handleTouchEnd = useCallback(() => setIsDragging(false), []);

  const progressPercent = (loadedCount / TOTAL_FRAMES) * 100;

  return (
    <div className="flex flex-col h-full">
      <div ref={containerRef}
        className={`relative flex-1 bg-gradient-to-br from-slate-50 to-teal-50/20 flex items-center justify-center overflow-hidden min-h-[280px] select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}>
        {!allLoaded && (
          <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center z-10 gap-3">
            <div className="w-48 h-2 bg-slate-100 rounded-full overflow-hidden">
              <motion.div className="h-full bg-teal-500 rounded-full" animate={{ width: `${progressPercent}%` }} transition={{ duration: 0.2 }} />
            </div>
            <p className="text-xs text-slate-500 font-medium">Loading 360° view… {loadedCount}/{TOTAL_FRAMES}</p>
          </div>
        )}
        {ANGLES.map((angle, i) => (
          <img key={angle} src={getImagePath(angle)} alt={`${productName} at ${angle}°`}
            className={`absolute inset-0 w-full h-full object-contain p-4 transition-opacity duration-0 ${i === currentFrame ? 'opacity-100' : 'opacity-0'}`}
            draggable={false} />
        ))}
        {allLoaded && isAutoSpinning && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/30 text-white text-xs px-3 py-1.5 rounded-full pointer-events-none backdrop-blur-sm">
            <span>↔</span><span>Drag to rotate</span>
          </div>
        )}
        {allLoaded && (
          <div className="absolute top-3 right-3 bg-white/70 backdrop-blur-sm border border-slate-200 text-slate-600 text-xs font-bold px-2.5 py-1 rounded-full">
            {ANGLES[currentFrame]}°
          </div>
        )}
      </div>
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

const ICUBedShowcase: React.FC<ICUBedShowcaseProps> = ({ description, productName, productId }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'motion' | '360'>('motion');

  const has360 = productId !== undefined && productId in PRODUCT_FRAME_CONFIG;

  const allFeatures: BedFeature[] = [
    { title: 'Back Rest Adjustment', description: 'The back rest adjusts from flat (0°) to upright (75°), allowing patients to sit up comfortably for meals, reading, or medical procedures.', icon: <ArrowUpFromLine className="w-5 h-5 text-teal-500" />, animation: BackRestAnimation, available: /Back Rest/i.test(description) },
    { title: 'Knee Rest Adjustment', description: 'The knee section elevates up to 45°, relieving pressure on the lower back and improving circulation for bedridden patients.', icon: <Minus className="w-5 h-5 text-teal-500" />, animation: KneeRestAnimation, available: /Knee Rest/i.test(description) },
    { title: 'Height Adjustment (Hi-Lo)', description: 'Motorized or manual height adjustment from 16" to 34", allowing caregivers to work comfortably and enabling safe patient transfers.', icon: <ArrowUpDown className="w-5 h-5 text-teal-500" />, animation: HeightAnimation, available: /Height|Hi.Lo/i.test(description) },
    { title: 'Trendelenburg & Reverse', description: 'The entire bed tilts up to ±15°. Trendelenburg position elevates the feet, while Reverse Trendelenburg elevates the head — used in critical care procedures.', icon: <TriangleRight className="w-5 h-5 text-teal-500" />, animation: TrendelenburgAnimation, available: /Trendelenburg/i.test(description) },
    { title: 'Leg Rest Adjustment', description: "The lower section of the bed adjusts independently, supporting the patient's legs at different angles for comfort and medical positioning.", icon: <Footprints className="w-5 h-5 text-teal-500" />, animation: LegRestAnimation, available: /Leg Rest|Kneerest/i.test(description) },
    { title: 'Collapsible Side Railings', description: 'Safety railings on both sides prevent patient falls. They collapse down quickly when caregivers need unobstructed access to the patient.', icon: <Shield className="w-5 h-5 text-teal-500" />, animation: SideRailingsAnimation, available: /Collapsible Side Railings?/i.test(description) },
  ];

  const features = allFeatures.filter(f => f.available);
  const hasMotion = features.length > 0;
  if (!hasMotion && !has360) return null;

  const showTabs = hasMotion && has360;
  const active = features[activeIndex];
  const ActiveAnimation = active?.animation;
  const goUp = () => setActiveIndex(i => Math.max(0, i - 1));
  const goDown = () => setActiveIndex(i => Math.min(features.length - 1, i + 1));

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-lg overflow-hidden mb-16">
      <div className="bg-gradient-to-r from-teal-500 to-teal-600 px-8 py-5 flex items-center justify-between">
        <div>
          <h2 className="text-white font-black text-xl">{activeTab === '360' ? '360° Product View' : 'Flexibility in Motion'}</h2>
          <p className="text-teal-100 text-sm mt-1">{productName} — Interactive Feature Guide</p>
        </div>
        {activeTab === 'motion' && hasMotion && <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">{features.length} Functions</span>}
        {activeTab === '360' && <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">360° View</span>}
      </div>
      {showTabs && (
        <div className="flex border-b border-slate-100 bg-slate-50">
          <button onClick={() => setActiveTab('motion')} className={`flex-1 py-3 text-sm font-bold transition-all ${activeTab === 'motion' ? 'text-teal-600 border-b-2 border-teal-500 bg-white' : 'text-slate-500 hover:text-slate-700'}`}>Flexibility in Motion</button>
          <button onClick={() => setActiveTab('360')} className={`flex-1 py-3 text-sm font-bold transition-all ${activeTab === '360' ? 'text-teal-600 border-b-2 border-teal-500 bg-white' : 'text-slate-500 hover:text-slate-700'}`}>360° View</button>
        </div>
      )}
      <AnimatePresence mode="wait">
        {activeTab === '360' && has360 && (
          <motion.div key="360" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="min-h-[420px] flex flex-col">
            <Viewer360 productId={productId!} productName={productName} />
          </motion.div>
        )}
        {(activeTab === 'motion' || !has360) && hasMotion && (
          <motion.div key="motion" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="grid lg:grid-cols-5 gap-0 min-h-[420px]">
            <div className="lg:col-span-2 border-r border-slate-100">
              <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100 bg-slate-50">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Movements</span>
                <div className="flex gap-1.5">
                  <button onClick={goUp} disabled={activeIndex === 0} className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-100 disabled:opacity-30 transition-all"><ChevronUp className="w-3.5 h-3.5 text-slate-600" /></button>
                  <button onClick={goDown} disabled={activeIndex === features.length - 1} className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-100 disabled:opacity-30 transition-all"><ChevronDown className="w-3.5 h-3.5 text-slate-600" /></button>
                </div>
              </div>
              <div className="divide-y divide-slate-100">
                {features.map((feature, index) => (
                  <button key={index} onClick={() => setActiveIndex(index)}
                    className={`w-full text-left px-5 py-4 flex items-center gap-3 transition-all hover:bg-teal-50 ${activeIndex === index ? 'bg-teal-50 border-l-4 border-teal-500' : 'border-l-4 border-transparent'}`}>
                    <span className="shrink-0">{feature.icon}</span>
                    <div className="flex-1 min-w-0"><p className={`font-bold text-sm leading-snug ${activeIndex === index ? 'text-teal-600' : 'text-slate-800'}`}>{feature.title}</p></div>
                    {activeIndex === index && <ChevronRight className="w-4 h-4 text-teal-500 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>
            <div className="lg:col-span-3 flex flex-col">
              <div className="flex-1 bg-gradient-to-br from-slate-50 to-teal-50/30 flex items-center justify-center p-6 min-h-[280px]">
                <AnimatePresence mode="wait">
                  <motion.div key={activeIndex} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }} className="w-full max-w-sm">
                    {ActiveAnimation && <ActiveAnimation />}
                  </motion.div>
                </AnimatePresence>
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={activeIndex} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }} className="p-6 border-t border-slate-100">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center">{active?.icon}</div>
                    <h3 className="font-black text-slate-900">{active?.title}</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{active?.description}</p>
                  <div className="flex items-center gap-2 mt-4">
                    {features.map((_, i) => (<button key={i} onClick={() => setActiveIndex(i)} className={`h-1.5 rounded-full transition-all ${i === activeIndex ? 'w-6 bg-teal-500' : 'w-1.5 bg-slate-200'}`} />))}
                    <span className="text-xs text-slate-400 ml-auto font-semibold">{activeIndex + 1} / {features.length}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ICUBedShowcase;