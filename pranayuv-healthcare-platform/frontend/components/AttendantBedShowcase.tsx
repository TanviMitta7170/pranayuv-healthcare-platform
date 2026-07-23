import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown, ChevronRight, Armchair, Package, Lock } from 'lucide-react';
import { RecliningAnimation, StorageAnimation, LockerAnimation } from './AttendantBedAnimations';

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
  animation: React.FC;
  available: (desc: string) => boolean;
}

const ALL_FEATURES: Feature[] = [
  {
    title: 'Bed to Chair Conversion',
    description: 'The attendant bed converts from a flat sleeping position to an upright chair position — perfect for attendants who need to sit upright during long stays at the patient\'s bedside.',
    icon: <Armchair className="w-5 h-5 text-teal-500" />,
    animation: RecliningAnimation,
    available: (desc) => /Reclining|Chair Position/i.test(desc),
  },
  {
    title: 'Storage Compartment',
    description: 'Built-in storage compartment under the bed frame allows attendants to store personal belongings, medicines, or medical accessories safely and within easy reach.',
    icon: <Package className="w-5 h-5 text-teal-500" />,
    animation: StorageAnimation,
    available: (desc) => /Storage/i.test(desc),
  },
  {
    title: 'Attached Locker',
    description: 'Lockable side locker provides secure storage for valuables. The door opens wide for easy access and locks securely when closed for peace of mind.',
    icon: <Lock className="w-5 h-5 text-teal-500" />,
    animation: LockerAnimation,
    available: (desc) => /Locker/i.test(desc),
  },
];

interface Props {
  description: string;
  productName: string;
}

const AttendantBedShowcase: React.FC<Props> = ({ description, productName }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const features = ALL_FEATURES.filter(f => f.available(description));
  const displayFeatures = features.length > 0 ? features : [ALL_FEATURES[1]];

  const active = displayFeatures[activeIndex];
  const ActiveAnimation = active.animation;

  const goUp = () => setActiveIndex(i => Math.max(0, i - 1));
  const goDown = () => setActiveIndex(i => Math.min(displayFeatures.length - 1, i + 1));

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-lg overflow-hidden mb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-500 to-teal-600 px-8 py-5 flex items-center justify-between">
        <div>
          <h2 className="text-white font-black text-xl">Product Features</h2>
          <p className="text-teal-100 text-sm mt-1">{productName} — Interactive Guide</p>
        </div>
        <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
          {displayFeatures.length} Feature{displayFeatures.length > 1 ? 's' : ''}
        </span>
      </div>

      <div className="grid lg:grid-cols-5 gap-0 min-h-[400px]">
        {/* Left: Feature List */}
        <div className="lg:col-span-2 border-r border-slate-100">
          <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100 bg-slate-50">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Features</span>
            <div className="flex gap-1.5">
              <button onClick={goUp} disabled={activeIndex === 0}
                className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-100 disabled:opacity-30 transition-all">
                <ChevronUp className="w-3.5 h-3.5 text-slate-600" />
              </button>
              <button onClick={goDown} disabled={activeIndex === displayFeatures.length - 1}
                className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-100 disabled:opacity-30 transition-all">
                <ChevronDown className="w-3.5 h-3.5 text-slate-600" />
              </button>
            </div>
          </div>
          <div className="divide-y divide-slate-100">
            {displayFeatures.map((feature, index) => (
              <button key={index} onClick={() => setActiveIndex(index)}
                className={`w-full text-left px-5 py-4 flex items-center gap-3 transition-all hover:bg-teal-50 ${
                  activeIndex === index ? 'bg-teal-50 border-l-4 border-teal-500' : 'border-l-4 border-transparent'
                }`}>
                <span className="shrink-0">{feature.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className={`font-bold text-sm leading-snug ${activeIndex === index ? 'text-teal-600' : 'text-slate-800'}`}>
                    {feature.title}
                  </p>
                </div>
                {activeIndex === index && <ChevronRight className="w-4 h-4 text-teal-500 shrink-0" />}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Animation + Description */}
        <div className="lg:col-span-3 flex flex-col">
          <div className="flex-1 bg-gradient-to-br from-slate-50 to-teal-50/30 flex items-center justify-center p-6 min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.div key={activeIndex} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }} className="w-full max-w-sm">
                <ActiveAnimation />
              </motion.div>
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={activeIndex} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }} className="p-6 border-t border-slate-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center">
                  {active.icon}
                </div>
                <h3 className="font-black text-slate-900">{active.title}</h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">{active.description}</p>
              <div className="flex items-center gap-2 mt-4">
                {displayFeatures.map((_, i) => (
                  <button key={i} onClick={() => setActiveIndex(i)}
                    className={`h-1.5 rounded-full transition-all ${i === activeIndex ? 'w-6 bg-teal-500' : 'w-1.5 bg-slate-200'}`} />
                ))}
                <span className="text-xs text-slate-400 ml-auto font-semibold">{activeIndex + 1} / {displayFeatures.length}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default AttendantBedShowcase;