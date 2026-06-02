
import React, { useState, useEffect } from 'react';
import { UserPlus, Cpu, Banknote, HeartPulse, ShieldCheck, Microscope, LucideIcon } from 'lucide-react';
import { apiService } from '../services/apiService';
import { HomeContent } from '../types';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

const iconMap: Record<string, LucideIcon> = {
  'UserPlus': UserPlus,
  'Cpu': Cpu,
  'Banknote': Banknote,
  'HeartPulse': HeartPulse,
  'ShieldCheck': ShieldCheck,
  'Microscope': Microscope
};

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description, color }) => (
  <div className="group p-8 bg-white rounded-3xl border border-slate-100 hover:border-blue-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
    <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
      <Icon className="w-7 h-7" />
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">{title}</h3>
    <p className="text-slate-600 leading-relaxed text-sm">
      {description}
    </p>
  </div>
);

const Features: React.FC = () => {
  const [features, setFeatures] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fallbackFeatures = [
    { icon: UserPlus, title: "Patient-Centric", description: "Intuitive medical interfaces.", color: "bg-blue-50 text-blue-600" },
    { icon: Cpu, title: "Smart Tech", description: "Advanced IoT solutions.", color: "bg-teal-50 text-teal-600" },
    { icon: HeartPulse, title: "Vitals", description: "Predictive bio-analytics.", color: "bg-red-50 text-red-600" }
  ];

  useEffect(() => {
    apiService.getHomeByType('FEATURE').then(data => {
      if (data && data.length > 0) {
        const mapped = data.map(item => ({
          icon: iconMap[item.imageUrl] || Microscope, // Use imageUrl field for icon name
          title: item.title,
          description: item.description,
          color: "bg-blue-50 text-blue-600" // Default color
        }));
        setFeatures(mapped);
      } else {
        setFeatures(fallbackFeatures);
      }
      setLoading(false);
    }).catch(() => {
      setFeatures(fallbackFeatures);
      setLoading(false);
    });
  }, []);

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-sm font-extrabold text-blue-600 uppercase tracking-[0.2em] mb-4">Our Core Values</h2>
          <h3 className="text-4xl lg:text-5xl font-bold text-slate-900">Our Healthcare Solutions</h3>
          <div className="w-24 h-1 bg-blue-600 mx-auto mt-6 rounded-full"></div>
          <p className="text-slate-600 mt-6 max-w-2xl mx-auto text-lg">
            Designed with care, built for impact. We provide end-to-end technology solutions for the modern medical ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
             [1,2,3].map(i => <div key={i} className="h-64 bg-slate-50 animate-pulse rounded-3xl" />)
          ) : (
            features.map((feature, idx) => (
              <FeatureCard key={idx} {...feature} />
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Features;
