import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ArrowRight, Activity, Cpu, Heart, Zap, Bell, Shield, Wifi, Thermometer } from 'lucide-react';
import { Link } from 'react-router-dom';

// ── Live Vitals widget for REN360 ──────────────────────────────────────────
const LiveVitalsWidget: React.FC = () => {
  const [bpm, setBpm] = useState(74);
  const [bars, setBars] = useState<number[]>(
    [3, 6, 4, 8, 5, 9, 4, 7, 5, 8, 6, 4, 9, 5, 7, 3, 8, 6, 4, 7]
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setBpm(70 + Math.floor(Math.random() * 12));
      setBars(prev => [...prev.slice(1), Math.floor(Math.random() * 9) + 1]);
    }, 900);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-slate-100 p-5 w-52">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1.5">
          <Activity className="w-4 h-4 text-red-500" />
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Heart Rate</span>
        </div>
        <span className="text-[10px] font-black text-red-500 bg-red-50 px-2 py-0.5 rounded-full flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
          LIVE
        </span>
      </div>
      <div className="flex items-baseline gap-1 mb-3">
        <motion.span
          key={bpm}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-black text-slate-900"
        >
          {bpm}
        </motion.span>
        <span className="text-sm font-bold text-slate-400">BPM</span>
      </div>
      <div className="flex items-end gap-0.5 h-10">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 bg-red-100 rounded-t-sm"
            animate={{ height: `${h * 10}%` }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            style={{ minHeight: 3 }}
          />
        ))}
      </div>
    </div>
  );
};

// ── System Energy widget for REN360 ───────────────────────────────────────
const SystemEnergyWidget: React.FC = () => (
  <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-slate-100 p-5 w-48">
    <div className="flex items-center justify-between mb-3">
      <Zap className="w-4 h-4 text-teal-400" />
      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">System Energy</span>
    </div>
    <div className="mb-1">
      <span className="text-xl font-black text-slate-900">Optimal</span>
    </div>
    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
      <motion.div
        className="bg-teal-500 h-full rounded-full"
        initial={{ width: '0%' }}
        animate={{ width: '85%' }}
        transition={{ duration: 1.5, ease: 'easeOut', repeat: Infinity, repeatType: 'reverse', repeatDelay: 2 }}
      />
    </div>
    <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-tighter">System Energy Index</p>
  </div>
);

// ── Wellness Alert widget ──────────────────────────────────────────────────
const WellnessAlertWidget: React.FC = () => (
  <motion.div
    className="bg-slate-900 rounded-2xl shadow-2xl p-4 flex items-center gap-3 min-w-[180px]"
    animate={{ y: [0, -6, 0] }}
    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
  >
    <div className="w-9 h-9 bg-teal-500 rounded-xl flex items-center justify-center shrink-0">
      <Bell className="w-4 h-4 text-white" />
    </div>
    <div>
      <p className="text-xs font-bold text-white">Wellness Alert</p>
      <p className="text-[10px] text-slate-400">Hydration target reached</p>
    </div>
  </motion.div>
);

// ── Bed Status widget for Ayuv Bed ─────────────────────────────────────────
const BedStatusWidget: React.FC = () => {
  const metrics = [
    { label: 'Head elevation', value: 35, color: 'bg-[#1B4F6A]' },
    { label: 'Leg elevation', value: 15, color: 'bg-[#4AABAA]' },
    { label: 'Pressure relief', value: 82, color: 'bg-slate-400' },
    { label: 'Thermal comfort', value: 94, color: 'bg-[#6E8FA3]' },
  ];
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-slate-100 p-5 w-56">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Ayuv Bed Status</span>
        <span className="flex items-center gap-1 text-[10px] font-black text-violet-600 bg-violet-50 px-2 py-0.5 rounded-full">
          <span className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-pulse" />
          Active
        </span>
      </div>
      <div className="space-y-3">
        {metrics.map(m => (
          <div key={m.label}>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-slate-500">{m.label}</span>
              <span className="font-bold text-slate-700">{m.value}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${m.color}`}
                initial={{ width: 0 }}
                animate={{ width: `${m.value}%` }}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── Sensor Alert widget for Ayuv Bed ──────────────────────────────────────
const SensorWidget: React.FC = () => (
  <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-slate-100 p-4 w-44">
    <div className="flex items-center gap-2 mb-3">
      <Shield className="w-4 h-4 text-green-500" />
      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Safety</span>
    </div>
    <div className="flex items-center gap-1.5 mb-1">
      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
      <span className="text-xs font-bold text-green-600">No alerts</span>
    </div>
    <p className="text-[10px] text-slate-400 leading-relaxed">All pressure sensors nominal. Fall detection armed.</p>
  </div>
);

// ── Main Component ─────────────────────────────────────────────────────────
const tabs = [
  {
    id: 'ren360',
    label: 'REN360 Software',
    emoji: '',
    tag: 'IoT · AI · Real-time Analytics',
    headline: 'Industry-Leading IoT Diagnostics Platform',
    subheadline:
      'Pranayuv REN360 merges human biology with advanced machine intelligence. We don\'t just track vitals — we predict wellness outcomes in real-time using our proprietary CORE-AI engine.',
    accentColor: 'blue',
    accentHex: '#2563eb',
    accentLight: 'bg-teal-50',
    accentText: 'text-teal-500',
    accentBorder: 'border-teal-100',
    accentBadge: 'bg-teal-100 text-teal-600',
    ctaGradient: 'from-teal-500 to-teal-600',
    features: [
      { icon: Activity, title: 'Real-Time Vitals Monitoring', desc: 'Continuous BPM, SpO₂, and system energy index tracking with live CORE-AI analysis.', color: 'bg-red-50 text-red-500' },
      { icon: Cpu, title: 'Predictive Wellness Engine', desc: 'AI algorithms detect anomalies before they become critical, sending instant Wellness Alerts.', color: 'bg-teal-50 text-teal-500' },
      { icon: Wifi, title: 'Seamless IoT Integration', desc: 'Connects with wearables, bedside monitors, and smart medical devices via open protocols.', color: 'bg-teal-50 text-teal-600' },
      { icon: Shield, title: '360° Health Dashboard', desc: 'Unified view of patient data across all devices, accessible anywhere by clinicians and patients.', color: 'bg-violet-50 text-violet-600' },
    ],
    stats: [
      { value: '74', unit: 'BPM', label: 'Live Heart Rate' },
      { value: '98', unit: '%', label: 'SpO₂ Accuracy' },
      { value: '360', unit: '°', label: 'Health Coverage' },
    ],
    visuals: (
      <div className="relative h-72 flex items-center justify-center">
        <motion.div
          className="absolute top-0 right-8"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <LiveVitalsWidget />
        </motion.div>
        <motion.div
          className="absolute bottom-0 left-4"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <SystemEnergyWidget />
        </motion.div>
        <motion.div
          className="absolute top-1/2 right-0 -translate-y-1/2"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        >
          <WellnessAlertWidget />
        </motion.div>
      </div>
    ),
  },
  {
    id: 'ayuvbed',
    label: 'Ayuv Bed',
    emoji: '',
    tag: 'IoT · Hybrid · Convertible',
    headline: 'An Affordable Hybrid Convertible Bed for Patient Care',
    subheadline:
      'The AYUV Bed seamlessly transforms between a hospital bed and a wheelchair — solving the critical challenges of patient mobility, caregiver burden, and hygiene care. IoT-enabled, patent-applied, and prototype-proven.',
    accentColor: 'navy',
    accentHex: '#1B4F6A',
    accentLight: 'bg-slate-50',
    accentText: 'text-slate-700',
    accentBorder: 'border-slate-200',
    accentBadge: 'bg-slate-100 text-slate-700',
    ctaGradient: 'from-[#1B4F6A] to-[#0f3347]',
    features: [
      { icon: Heart, title: 'Bed–Wheelchair Conversion', desc: 'Seamlessly transforms into a wheelchair, addressing both mobility and comfort needs for bedridden patients.', color: 'bg-slate-100 text-slate-700' },
      { icon: Wifi, title: 'IoT Real-Time Monitoring', desc: 'Microcontrollers, sensors, and IoT modules enable real-time health monitoring and remote bed control.', color: 'bg-slate-100 text-slate-700' },
      { icon: Thermometer, title: 'Comfort & Accessibility', desc: 'Adjustable height, LED displays, inbuilt sanitary fittings, and IoT control for complete hygiene care.', color: 'bg-slate-100 text-slate-700' },
      { icon: Bell, title: 'Advanced Safety Features', desc: 'Fall prevention, locking systems, pressure sensors, X-ray facility on bed, and labour bed capability.', color: 'bg-slate-100 text-slate-700' },
    ],
    stats: [
      { value: '2', unit: 'in 1', label: 'Bed + Wheelchair' },
      { value: 'IoT', unit: '', label: 'Real-Time Monitoring' },
      { value: 'Patent', unit: '', label: 'Applied' },
    ],
    visuals: (
      <div className="relative h-72 flex items-center justify-center">
        <motion.div
          className="absolute top-0 right-4"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <BedStatusWidget />
        </motion.div>
        <motion.div
          className="absolute bottom-4 left-4"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        >
          <SensorWidget />
        </motion.div>
      </div>
    ),
  },
];

const FeaturedProducts: React.FC = () => {
  const [active, setActive] = useState(0);
  const tab = tabs[active];
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-60px' });

  return (
    <section ref={sectionRef} className="py-24 bg-slate-50 overflow-hidden">
      {/* Background blob */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-10 blur-3xl transition-all duration-700"
        style={{ background: active === 0 ? '#3b82f6' : '#8b5cf6' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-sm font-extrabold uppercase tracking-[0.2em] mb-4" style={{ color: tab.accentHex }}>
            Our Innovations
          </h2>
          <h3 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4 leading-tight">
            Powering the Future of{' '}
            <span style={{ color: tab.accentHex }}>Healthcare</span>
          </h3>
          <div className="w-24 h-1 mx-auto rounded-full mt-2 transition-colors duration-500" style={{ background: tab.accentHex }} />
          <p className="text-slate-600 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
            Pranayuv Technologies combines AI, IoT, and smart hardware to transform how care is delivered and experienced.
          </p>
        </motion.div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex rounded-2xl p-1.5 bg-white border border-slate-100 shadow-sm gap-1">
            {tabs.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setActive(i)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                  active === i
                    ? 'text-white shadow-md'
                    : 'text-slate-500 hover:text-slate-700 bg-transparent'
                }`}
                style={active === i ? { background: t.accentHex } : {}}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
            className={`rounded-3xl bg-white border ${tab.accentBorder} shadow-lg overflow-hidden`}
          >
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Left: Content */}
              <div className="p-8 lg:p-12 flex flex-col justify-between">
                <div>
                  {/* Tag */}
                  <span className={`inline-block text-xs font-bold tracking-widest uppercase rounded-full px-3 py-1 mb-5 ${tab.accentBadge}`}>
                    {tab.tag}
                  </span>

                  <h4 className="text-2xl lg:text-3xl font-extrabold text-slate-900 leading-snug mb-4">
                    {tab.headline}
                  </h4>
                  <p className="text-slate-600 text-base leading-relaxed mb-8">
                    {tab.subheadline}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3 mb-8">
                    {tab.stats.map(s => (
                      <div key={s.label} className={`rounded-2xl ${tab.accentLight} p-3 text-center`}>
                        <div className="flex items-baseline justify-center gap-0.5">
                          <span className="text-xl font-extrabold text-slate-900">{s.value}</span>
                          {s.unit && (
                            <span className={`text-xs font-bold ${tab.accentText}`}>{s.unit}</span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {tab.features.map((f, i) => (
                      <motion.div
                        key={f.title}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 * i }}
                        className="flex gap-3 items-start p-3 rounded-2xl border border-slate-100 bg-slate-50 hover:border-slate-200 hover:bg-white transition-all"
                      >
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${f.color}`}>
                          <f.icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900">{f.title}</p>
                          <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{f.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <Link
                  to="/products"
                  className={`group inline-flex items-center gap-2 self-start px-7 py-3.5 rounded-2xl text-white text-sm font-bold shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all bg-gradient-to-r ${tab.ctaGradient}`}
                >
                  Explore {tab.label}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Right: Visual */}
              <div className={`${tab.accentLight} p-8 lg:p-12 border-t lg:border-t-0 lg:border-l ${tab.accentBorder} flex items-center justify-center`}>
                <div className="w-full relative">
                  {/* Decorative rings */}
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border-2 border-dashed opacity-20 animate-[spin_20s_linear_infinite]"
                    style={{ borderColor: tab.accentHex }}
                  />
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full border opacity-10 animate-[spin_15s_linear_infinite_reverse]"
                    style={{ borderColor: tab.accentHex }}
                  />
                  {tab.visuals}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default FeaturedProducts;