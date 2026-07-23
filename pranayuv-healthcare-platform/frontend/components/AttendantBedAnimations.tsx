import React, { useEffect, useState } from 'react';

// ── Reclining / Chair Conversion Animation ───────────────────────────────
export const RecliningAnimation: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [going, setGoing] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { setGoing(-1); return p - 1; }
        if (p <= 0) { setGoing(1); return p + 1; }
        return p + going;
      });
    }, 25);
    return () => clearInterval(interval);
  }, [going]);

  // Interpolate between bed (0) and chair (100) positions
  const backAngle = (progress / 100) * 85; // 0 to 85 degrees
  const legAngle = (progress / 100) * 90;  // 0 to 90 degrees (legs hang down)
  const label = progress < 20 ? 'Bed Position' : progress > 80 ? 'Chair Position' : 'Converting...';

  const backRad = (backAngle * Math.PI) / 180;
  const legRad = (legAngle * Math.PI) / 180;

  // Back rest pivot at (160, 210)
  const backLen = 100;
  const backEndX = 160 + Math.cos(Math.PI - backRad) * backLen;
  const backEndY = 210 - Math.sin(Math.PI - backRad) * backLen;

  // Leg rest pivot at (260, 210)
  const legLen = 80;
  const legEndX = 260 + Math.cos(legRad) * legLen;
  const legEndY = 210 + Math.sin(legRad) * legLen;

  return (
    <svg viewBox="0 0 400 280" className="w-full h-full">
      {/* Floor */}
      <line x1="50" y1="250" x2="350" y2="250" stroke="#cbd5e1" strokeWidth="2"/>
      {/* Bed frame base */}
      <rect x="130" y="208" width="140" height="10" rx="3" fill="#1B4F6A"/>
      {/* Legs */}
      <rect x="135" y="218" width="8" height="32" rx="2" fill="#334155"/>
      <rect x="257" y="218" width="8" height="32" rx="2" fill="#334155"/>
      {/* Wheels */}
      <circle cx="139" cy="250" r="6" fill="#475569"/>
      <circle cx="261" cy="250" r="6" fill="#475569"/>
      {/* Back rest section */}
      <line x1="160" y1="210" x2={backEndX} y2={backEndY} stroke="#1B4F6A" strokeWidth="14" strokeLinecap="round"/>
      <line x1="160" y1="210" x2={backEndX} y2={backEndY} stroke="#4AA9A7" strokeWidth="9" strokeLinecap="round"/>
      <line x1="163" y1="208" x2={backEndX - 2} y2={backEndY + 2} stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round"/>
      {/* Leg section */}
      <line x1="260" y1="210" x2={legEndX} y2={legEndY} stroke="#1B4F6A" strokeWidth="14" strokeLinecap="round"/>
      <line x1="260" y1="210" x2={legEndX} y2={legEndY} stroke="#4AA9A7" strokeWidth="9" strokeLinecap="round"/>
      {/* Armrests (appear in chair mode) */}
      {progress > 50 && (
        <>
          <rect x={backEndX - 5} y={backEndY + 2} width="30" height="5" rx="2" fill="#94a3b8" opacity={(progress - 50) / 50}/>
        </>
      )}
      {/* Status */}
      <text x="200" y="165" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#4AA9A7">{label}</text>
      <text x="200" y="152" textAnchor="middle" fontSize="10" fill="#64748b">
        {progress < 20 ? 'Full flat bed for sleeping' : progress > 80 ? 'Upright chair for sitting' : `Back: ${Math.round(backAngle)}° | Legs: ${Math.round(legAngle)}°`}
      </text>
      {/* Progress bar */}
      <rect x="100" y="175" width="200" height="6" rx="3" fill="#e2e8f0"/>
      <rect x="100" y="175" width={progress * 2} height="6" rx="3" fill="#4AA9A7"/>
      <text x="100" y="192" fontSize="9" fill="#94a3b8">Bed</text>
      <text x="290" y="192" fontSize="9" fill="#94a3b8" textAnchor="end">Chair</text>
      {/* Label */}
      <text x="200" y="270" textAnchor="middle" fontSize="11" fill="#1B4F6A" fontWeight="bold">Bed → Chair Conversion</text>
    </svg>
  );
};

// ── Storage Drawer Animation ─────────────────────────────────────────────
export const StorageAnimation: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(0);
  const [going, setGoing] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setDrawerOpen(d => {
        if (d >= 40) { setGoing(-1); return d - 1; }
        if (d <= 0) { setGoing(1); return d + 1; }
        return d + going;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [going]);

  return (
    <svg viewBox="0 0 400 280" className="w-full h-full">
      {/* Floor */}
      <line x1="50" y1="250" x2="350" y2="250" stroke="#cbd5e1" strokeWidth="2"/>
      {/* Bed frame */}
      <rect x="100" y="180" width="200" height="12" rx="4" fill="#1B4F6A"/>
      {/* Mattress */}
      <rect x="100" y="165" width="200" height="16" rx="4" fill="#4AA9A7"/>
      <rect x="100" y="157" width="200" height="9" rx="3" fill="#e2e8f0"/>
      {/* Pillow */}
      <ellipse cx="280" cy="161" rx="18" ry="8" fill="white" opacity="0.9"/>
      {/* Legs */}
      <rect x="108" y="192" width="10" height="58" rx="3" fill="#334155"/>
      <rect x="282" y="192" width="10" height="58" rx="3" fill="#334155"/>
      {/* Wheels */}
      <circle cx="113" cy="250" r="6" fill="#475569"/>
      <circle cx="287" cy="250" r="6" fill="#475569"/>
      {/* Storage compartment under bed */}
      <rect x="130" y="193" width="140" height="55" rx="4" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5"/>
      {/* Drawer sliding out */}
      <rect x={130 - drawerOpen} y="210" width="130" height="30" rx="3" fill="#4AA9A7" opacity="0.8"/>
      <rect x={130 - drawerOpen} y="210" width="130" height="30" rx="3" fill="none" stroke="#1B4F6A" strokeWidth="1.5"/>
      {/* Drawer handle */}
      <rect x={130 - drawerOpen + 50} y="222" width="30" height="6" rx="3" fill="#1B4F6A"/>
      {/* Items inside drawer */}
      {drawerOpen > 15 && (
        <>
          <rect x={130 - drawerOpen + 8} y="215" width="20" height="18" rx="2" fill="#94a3b8" opacity="0.7"/>
          <rect x={130 - drawerOpen + 32} y="217" width="15" height="14" rx="2" fill="#cbd5e1" opacity="0.7"/>
        </>
      )}
      {/* Status */}
      <text x="200" y="155" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#4AA9A7">
        {drawerOpen > 30 ? 'Storage Open ✓' : drawerOpen < 5 ? 'Storage Closed' : 'Opening...'}
      </text>
      <text x="200" y="143" textAnchor="middle" fontSize="10" fill="#64748b">Under-bed storage compartment</text>
      {/* Label */}
      <text x="200" y="270" textAnchor="middle" fontSize="11" fill="#1B4F6A" fontWeight="bold">Storage Compartment Access</text>
    </svg>
  );
};

// ── Locker Opening Animation ─────────────────────────────────────────────
export const LockerAnimation: React.FC = () => {
  const [doorAngle, setDoorAngle] = useState(0);
  const [going, setGoing] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setDoorAngle(d => {
        if (d >= 90) { setGoing(-1); return d - 1.5; }
        if (d <= 0) { setGoing(1); return d + 1.5; }
        return d + going * 1.5;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [going]);

  const rad = (doorAngle * Math.PI) / 180;
  const doorWidth = 50;
  const doorX2 = 180 + Math.cos(rad) * doorWidth;
  const doorY2 = 140 + Math.sin(rad) * doorWidth * 0.3;

  return (
    <svg viewBox="0 0 400 280" className="w-full h-full">
      {/* Floor */}
      <line x1="50" y1="250" x2="350" y2="250" stroke="#cbd5e1" strokeWidth="2"/>
      {/* Locker body */}
      <rect x="150" y="100" width="100" height="140" rx="5" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="2"/>
      {/* SS top */}
      <rect x="150" y="100" width="100" height="12" rx="5" fill="#4AA9A7"/>
      {/* Drawer */}
      <rect x="158" y="120" width="84" height="30" rx="3" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1"/>
      <rect x="188" y="132" width="24" height="6" rx="3" fill="#94a3b8"/>
      {/* Door */}
      <polygon
        points={`180,150 180,230 ${doorX2},${doorY2 + 80} ${doorX2},${doorY2}`}
        fill="#4AA9A7"
        opacity="0.9"
        stroke="#1B4F6A"
        strokeWidth="1.5"
      />
      {/* Door handle */}
      <circle cx="175" cy="190" r="5" fill="#1B4F6A"/>
      {/* Inside of locker when open */}
      {doorAngle > 30 && (
        <>
          <rect x="185" y="155" width="55" height="70" rx="2" fill="#f8fafc"/>
          <rect x="190" y="160" width="45" height="15" rx="2" fill="#cbd5e1" opacity="0.7"/>
          <rect x="190" y="180" width="30" height="12" rx="2" fill="#cbd5e1" opacity="0.5"/>
          <rect x="190" y="197" width="40" height="20" rx="2" fill="#e2e8f0" opacity="0.6"/>
        </>
      )}
      {/* Legs */}
      <rect x="158" y="240" width="10" height="10" rx="2" fill="#475569"/>
      <rect x="232" y="240" width="10" height="10" rx="2" fill="#475569"/>
      {/* Status */}
      <text x="200" y="85" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#4AA9A7">
        {doorAngle > 75 ? 'Locker Open ✓' : doorAngle < 10 ? 'Locker Closed' : 'Opening...'}
      </text>
      <text x="200" y="73" textAnchor="middle" fontSize="10" fill="#64748b">Lockable storage compartment</text>
      {/* Label */}
      <text x="200" y="270" textAnchor="middle" fontSize="11" fill="#1B4F6A" fontWeight="bold">Attached Locker — Lockable Storage</text>
    </svg>
  );
};

export default { RecliningAnimation, StorageAnimation, LockerAnimation };