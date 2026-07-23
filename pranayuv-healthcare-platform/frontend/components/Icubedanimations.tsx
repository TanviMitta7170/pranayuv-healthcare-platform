import React, { useEffect, useState } from 'react';
import { motion, animate, useMotionValue, useTransform } from 'framer-motion';

// ── Back Rest Animation ──────────────────────────────────────────────────
export const BackRestAnimation: React.FC = () => {
  const [angle, setAngle] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setAngle(a => a >= 75 ? 0 : a + 1);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  const rad = (angle * Math.PI) / 180;
  const backLength = 120;
  const backEndX = 200 + Math.cos(Math.PI - rad) * backLength;
  const backEndY = 220 - Math.sin(Math.PI - rad) * backLength;

  return (
    <svg viewBox="0 0 400 280" className="w-full h-full">
      <defs>
        <linearGradient id="bedGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4AA9A7" stopOpacity="0.2"/>
          <stop offset="100%" stopColor="#1B4F6A" stopOpacity="0.1"/>
        </linearGradient>
      </defs>
      {/* Floor */}
      <line x1="50" y1="250" x2="350" y2="250" stroke="#cbd5e1" strokeWidth="2"/>
      {/* Bed frame base */}
      <rect x="80" y="220" width="240" height="15" rx="4" fill="#1B4F6A"/>
      {/* Legs */}
      <rect x="90" y="235" width="10" height="20" rx="2" fill="#334155"/>
      <rect x="300" y="235" width="10" height="20" rx="2" fill="#334155"/>
      {/* Wheels */}
      <circle cx="95" cy="255" r="5" fill="#475569"/>
      <circle cx="305" cy="255" r="5" fill="#475569"/>
      {/* Flat section */}
      <rect x="200" y="205" width="120" height="16" rx="4" fill="#4AA9A7"/>
      {/* Back rest - rotates */}
      <motion.g>
        <line
          x1="200" y1="220"
          x2={backEndX} y2={backEndY}
          stroke="#4AA9A7" strokeWidth="14" strokeLinecap="round"
        />
        {/* Mattress on backrest */}
        <line
          x1="205" y1="218"
          x2={backEndX - 3} y2={backEndY + 3}
          stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round"
        />
      </motion.g>
      {/* Pillow */}
      <ellipse cx={backEndX - 10} cy={backEndY - 5} rx="12" ry="8" fill="white" opacity="0.8"/>
      {/* Side railings */}
      <rect x="200" y="195" width="120" height="6" rx="3" fill="#94a3b8" opacity="0.6"/>
      {/* Angle indicator */}
      <path d={`M 200 220 L 260 220 A 60 60 0 0 0 ${200 + 60 * Math.cos(Math.PI - rad)} ${220 - 60 * Math.sin(Math.PI - rad)}`}
        fill="none" stroke="#4AA9A7" strokeWidth="1.5" strokeDasharray="4 2" opacity="0.5"/>
      {/* Angle text */}
      <text x="200" y="175" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#4AA9A7">{angle}°</text>
      <text x="200" y="165" textAnchor="middle" fontSize="10" fill="#64748b">Back Rest Angle</text>
      {/* Label */}
      <text x="200" y="270" textAnchor="middle" fontSize="11" fill="#1B4F6A" fontWeight="bold">Back Rest Adjustment (0° – 75°)</text>
    </svg>
  );
};

// ── Knee Rest Animation ──────────────────────────────────────────────────
export const KneeRestAnimation: React.FC = () => {
  const [angle, setAngle] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setAngle(a => a >= 45 ? 0 : a + 1);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  const rad = (angle * Math.PI) / 180;
  const kneeLength = 80;
  const kneeEndX = 220 + Math.cos(rad) * kneeLength;
  const kneeEndY = 215 - Math.sin(rad) * kneeLength;

  return (
    <svg viewBox="0 0 400 280" className="w-full h-full">
      {/* Floor */}
      <line x1="50" y1="250" x2="350" y2="250" stroke="#cbd5e1" strokeWidth="2"/>
      {/* Bed frame */}
      <rect x="80" y="215" width="240" height="15" rx="4" fill="#1B4F6A"/>
      {/* Legs */}
      <rect x="90" y="230" width="10" height="20" rx="2" fill="#334155"/>
      <rect x="300" y="230" width="10" height="20" rx="2" fill="#334155"/>
      <circle cx="95" cy="250" r="5" fill="#475569"/>
      <circle cx="305" cy="250" r="5" fill="#475569"/>
      {/* Back section - flat */}
      <rect x="80" y="200" width="140" height="16" rx="4" fill="#4AA9A7"/>
      {/* Knee section - rotates upward */}
      <line x1="220" y1="215" x2={kneeEndX} y2={kneeEndY} stroke="#4AA9A7" strokeWidth="14" strokeLinecap="round"/>
      <line x1="223" y1="213" x2={kneeEndX - 2} y2={kneeEndY + 2} stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round"/>
      {/* Lower leg section - hangs down from knee */}
      <line x1={kneeEndX} y1={kneeEndY} x2={kneeEndX + 40} y2={kneeEndY + 30} stroke="#4AA9A7" strokeWidth="12" strokeLinecap="round" opacity="0.7"/>
      {/* Angle text */}
      <text x="200" y="175" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#4AA9A7">{angle}°</text>
      <text x="200" y="165" textAnchor="middle" fontSize="10" fill="#64748b">Knee Rest Angle</text>
      {/* Label */}
      <text x="200" y="270" textAnchor="middle" fontSize="11" fill="#1B4F6A" fontWeight="bold">Knee Rest Adjustment (0° – 45°)</text>
    </svg>
  );
};

// ── Height Adjustment Animation ──────────────────────────────────────────
export const HeightAnimation: React.FC = () => {
  const [height, setHeight] = useState(0);
  const [going, setGoing] = useState(1);
  useEffect(() => {
    const interval = setInterval(() => {
      setHeight(h => {
        if (h >= 60) { setGoing(-1); return h - 1; }
        if (h <= 0) { setGoing(1); return h + 1; }
        return h + going;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [going]);

  const bedY = 200 - height;
  const inches = Math.round(16 + (height / 60) * 18);

  return (
    <svg viewBox="0 0 400 300" className="w-full h-full">
      {/* Floor */}
      <line x1="50" y1="270" x2="350" y2="270" stroke="#cbd5e1" strokeWidth="2"/>
      {/* Height ruler */}
      <line x1="60" y1="150" x2="60" y2="270" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 3"/>
      {[0,1,2,3,4,5,6].map(i => (
        <g key={i}>
          <line x1="55" y1={270 - i*20} x2="65" y2={270 - i*20} stroke="#94a3b8" strokeWidth="1"/>
          <text x="48" y={274 - i*20} fontSize="8" fill="#94a3b8" textAnchor="middle">{16 + i*3}"</text>
        </g>
      ))}
      {/* Telescopic legs */}
      <motion.g animate={{ y: -height }} transition={{ duration: 0 }}>
        {/* Outer leg */}
        <rect x="110" y={210} width="12" height={60 + height} rx="3" fill="#475569"/>
        <rect x="278" y={210} width="12" height={60 + height} rx="3" fill="#475569"/>
        {/* Inner leg (shows extension) */}
        <rect x="113" y={210} width="6" height={height} rx="2" fill="#64748b"/>
        <rect x="281" y={210} width="6" height={height} rx="2" fill="#64748b"/>
        {/* Wheels */}
        <circle cx="116" cy={270} r="8" fill="#334155"/>
        <circle cx="284" cy={270} r="8" fill="#334155"/>
        {/* Bed surface */}
        <rect x="95" y={bedY} width="210" height="16" rx="5" fill="#1B4F6A"/>
        <rect x="95" y={bedY - 12} width="210" height="13" rx="4" fill="#4AA9A7"/>
        <rect x="95" y={bedY - 20} width="210" height="9" rx="3" fill="#e2e8f0"/>
        {/* Side railings */}
        <rect x="95" y={bedY - 30} width="210" height="5" rx="2" fill="#94a3b8" opacity="0.7"/>
        {/* Height indicator line */}
        <line x1="70" y1={bedY} x2="90" y2={bedY} stroke="#4AA9A7" strokeWidth="1.5" strokeDasharray="3 2"/>
      </motion.g>
      {/* Current height display */}
      <text x="200" y="140" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#4AA9A7">{inches}"</text>
      <text x="200" y="128" textAnchor="middle" fontSize="10" fill="#64748b">Current Height</text>
      {/* Label */}
      <text x="200" y="290" textAnchor="middle" fontSize="11" fill="#1B4F6A" fontWeight="bold">Height Adjustment (16" – 34")</text>
    </svg>
  );
};

// ── Trendelenburg Animation ──────────────────────────────────────────────
export const TrendelenburgAnimation: React.FC = () => {
  const [angle, setAngle] = useState(0);
  const [going, setGoing] = useState(1);
  useEffect(() => {
    const interval = setInterval(() => {
      setAngle(a => {
        if (a >= 15) { setGoing(-1); return a - 0.5; }
        if (a <= -15) { setGoing(1); return a + 0.5; }
        return a + going * 0.5;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [going]);

  const rad = (angle * Math.PI) / 180;
  const cx = 200, cy = 200;
  const len = 130;
  const x1 = cx - Math.cos(rad) * len;
  const y1 = cy + Math.sin(rad) * len;
  const x2 = cx + Math.cos(rad) * len;
  const y2 = cy - Math.sin(rad) * len;
  const mode = angle > 1 ? 'Trendelenburg' : angle < -1 ? 'Reverse Trendelenburg' : 'Flat';

  return (
    <svg viewBox="0 0 400 280" className="w-full h-full">
      {/* Floor */}
      <line x1="50" y1="240" x2="350" y2="240" stroke="#cbd5e1" strokeWidth="2"/>
      {/* Horizontal reference */}
      <line x1="60" y1="200" x2="340" y2="200" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5 3"/>
      {/* Bed */}
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1B4F6A" strokeWidth="16" strokeLinecap="round"/>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#4AA9A7" strokeWidth="10" strokeLinecap="round"/>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round"/>
      {/* Legs */}
      <line x1={x1 + 10} y1={y1} x2={x1 + 10} y2={240} stroke="#475569" strokeWidth="8" strokeLinecap="round"/>
      <line x1={x2 - 10} y1={y2} x2={x2 - 10} y2={240} stroke="#475569" strokeWidth="8" strokeLinecap="round"/>
      {/* Wheels */}
      <circle cx={x1 + 10} cy={240} r="6" fill="#334155"/>
      <circle cx={x2 - 10} cy={240} r="6" fill="#334155"/>
      {/* Patient outline */}
      <ellipse cx={x2 - 25} cy={y2 - 10} rx="10" ry="7" fill="#fbbf24" opacity="0.7"/>
      {/* Angle arc */}
      <path d={`M ${cx} ${cy} L ${cx + 50} ${cy} A 50 50 0 0 ${angle > 0 ? 1 : 0} ${cx + 50 * Math.cos(rad)} ${cy - 50 * Math.sin(rad)}`}
        fill="none" stroke="#4AA9A7" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.6"/>
      {/* Mode label */}
      <text x="200" y="155" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#4AA9A7">{mode}</text>
      <text x="200" y="143" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#1B4F6A">{Math.abs(angle).toFixed(1)}°</text>
      {/* Label */}
      <text x="200" y="263" textAnchor="middle" fontSize="11" fill="#1B4F6A" fontWeight="bold">Trendelenburg & Reverse (±15°)</text>
    </svg>
  );
};

// ── Leg Rest Animation ───────────────────────────────────────────────────
export const LegRestAnimation: React.FC = () => {
  const [angle, setAngle] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setAngle(a => a >= 40 ? 0 : a + 0.8);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  const rad = (angle * Math.PI) / 180;
  const legLength = 90;
  const legEndX = 300 - Math.cos(rad) * legLength;
  const legEndY = 210 + Math.sin(rad) * legLength;

  return (
    <svg viewBox="0 0 400 280" className="w-full h-full">
      {/* Floor */}
      <line x1="50" y1="250" x2="350" y2="250" stroke="#cbd5e1" strokeWidth="2"/>
      {/* Bed frame */}
      <rect x="80" y="215" width="240" height="15" rx="4" fill="#1B4F6A"/>
      {/* Legs */}
      <rect x="90" y="230" width="10" height="20" rx="2" fill="#334155"/>
      <rect x="300" y="230" width="10" height="20" rx="2" fill="#334155"/>
      <circle cx="95" cy="250" r="5" fill="#475569"/>
      <circle cx="305" cy="250" r="5" fill="#475569"/>
      {/* Back section */}
      <rect x="80" y="200" width="140" height="16" rx="4" fill="#4AA9A7"/>
      <rect x="80" y="192" width="140" height="9" rx="3" fill="#e2e8f0"/>
      {/* Knee section */}
      <rect x="218" y="200" width="12" height="16" rx="3" fill="#4AA9A7" opacity="0.7"/>
      {/* Leg rest - rotates downward */}
      <line x1="230" y1="210" x2={legEndX} y2={legEndY} stroke="#4AA9A7" strokeWidth="14" strokeLinecap="round"/>
      <line x1="233" y1="208" x2={legEndX - 2} y2={legEndY - 2} stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round"/>
      {/* Angle text */}
      <text x="200" y="170" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#4AA9A7">{Math.round(angle)}°</text>
      <text x="200" y="158" textAnchor="middle" fontSize="10" fill="#64748b">Leg Rest Angle</text>
      {/* Side railings */}
      <rect x="80" y="187" width="220" height="5" rx="2" fill="#94a3b8" opacity="0.5"/>
      {/* Label */}
      <text x="200" y="270" textAnchor="middle" fontSize="11" fill="#1B4F6A" fontWeight="bold">Leg Rest / Knee Rest Adjustment (0° – 40°)</text>
    </svg>
  );
};

// ── Side Railings Animation ──────────────────────────────────────────────
export const SideRailingsAnimation: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [railAngle, setRailAngle] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setRailAngle(a => {
        if (a >= 90) { setCollapsed(true); return a; }
        if (a <= 0 && collapsed) { setCollapsed(false); }
        return collapsed ? Math.max(0, a - 2) : a + 2;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [collapsed]);

  const rad = (railAngle * Math.PI) / 180;
  const railHeight = 50 * Math.cos(rad);

  return (
    <svg viewBox="0 0 400 280" className="w-full h-full">
      {/* Floor */}
      <line x1="50" y1="250" x2="350" y2="250" stroke="#cbd5e1" strokeWidth="2"/>
      {/* Bed frame */}
      <rect x="80" y="210" width="240" height="18" rx="4" fill="#1B4F6A"/>
      {/* Mattress */}
      <rect x="80" y="195" width="240" height="16" rx="4" fill="#4AA9A7"/>
      <rect x="80" y="187" width="240" height="9" rx="3" fill="#e2e8f0"/>
      {/* Legs */}
      <rect x="90" y="228" width="10" height="22" rx="2" fill="#334155"/>
      <rect x="300" y="228" width="10" height="22" rx="2" fill="#334155"/>
      <circle cx="95" cy="250" r="5" fill="#475569"/>
      <circle cx="305" cy="250" r="5" fill="#475569"/>
      {/* Left railing - collapsible */}
      <rect x="78" y={187 - railHeight} width="8" height={railHeight} rx="3" fill="#94a3b8"/>
      <rect x="76" y={187 - railHeight} width="12" height="5" rx="2" fill="#64748b"/>
      <rect x="76" y={187 - railHeight / 2} width="12" height="5" rx="2" fill="#64748b"/>
      {/* Right railing */}
      <rect x="314" y={187 - railHeight} width="8" height={railHeight} rx="3" fill="#94a3b8"/>
      <rect x="312" y={187 - railHeight} width="12" height="5" rx="2" fill="#64748b"/>
      <rect x="312" y={187 - railHeight / 2} width="12" height="5" rx="2" fill="#64748b"/>
      {/* Status */}
      <text x="200" y="160" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#4AA9A7">
        {railAngle >= 85 ? 'Collapsed ✓' : railAngle <= 5 ? 'Raised ✓' : 'Moving...'}
      </text>
      <text x="200" y="148" textAnchor="middle" fontSize="10" fill="#64748b">Side Railings Status</text>
      {/* Patient safety indicator */}
      <text x="200" y="270" textAnchor="middle" fontSize="11" fill="#1B4F6A" fontWeight="bold">Collapsible Side Railings — Patient Safety</text>
    </svg>
  );
};

export default { BackRestAnimation, KneeRestAnimation, HeightAnimation, TrendelenburgAnimation, LegRestAnimation, SideRailingsAnimation };