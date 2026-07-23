import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Building2, Truck, LayoutGrid, Car, Palmtree, Plus, Send, User, AtSign, Phone, ChevronRight } from 'lucide-react';
import { apiService } from '../services/apiService';

const PARTNERSHIPS = [
  {
    icon: Building2,
    title: 'Corporate & Institutional Ties',
    desc: 'Collaborate with us to offer advanced healthcare equipment for your hospitals, clinics, or government healthcare programs, improving patient care and outcomes.',
  },
  {
    icon: Truck,
    title: 'Distribution Partners',
    desc: 'Optimize your distribution operations with Pranayuv\'s trusted medical equipment network, perfect for swift, reliable, and wide-reaching deliveries across regions.',
  },
  {
    icon: LayoutGrid,
    title: 'Hospital & Facility Integration',
    desc: 'Enhance patient care within large hospital networks, multi-speciality centres, and healthcare campuses with our comprehensive equipment range.',
  },
  {
    icon: Car,
    title: 'Rental and Fleet Services',
    desc: 'Expand your business by offering Pranayuv medical equipment for rental services or integrate them into your healthcare facility fleet for efficient operations.',
  },
  {
    icon: Palmtree,
    title: 'Home Healthcare Providers',
    desc: 'Offer patients innovative and reliable home healthcare equipment options for post-surgery recovery, long-term care, and enhanced home health experiences.',
  },
  {
    icon: Plus,
    title: 'And Many More',
    desc: 'Interested in other partnership opportunities? Contact us to explore additional ways we can work together to revolutionize healthcare equipment delivery.',
  },
];

const STEPS = [
  {
    num: '1',
    title: 'Fill Out the Partnership Form',
    desc: 'Complete our detailed partnership form below with information about your organization and your specific requirements.',
  },
  {
    num: '2',
    title: 'We\'ll Reach Out to You',
    desc: 'Our team will review your submission and contact you to discuss potential collaboration opportunities and customization options.',
  },
  {
    num: '3',
    title: 'Begin the Partnership',
    desc: 'Once everything is in place, we\'ll work together to integrate our healthcare solutions into your operations, ensuring a seamless and successful partnership.',
  },
];

const PARTNERSHIP_TYPES = [
  'Hospital / Clinic Supply',
  'Distribution Partner',
  'Home Healthcare',
  'Government / Institutional',
  'Rental Services',
  'Fleet Orders',
  'Other',
];

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Puducherry', 'Chandigarh',
];

const PartnerWithUs: React.FC = () => {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', whatsapp: '',
    company: '', state: '', city: '', pincode: '',
    partnershipType: '', description: '', remark: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async () => {
    if (!form.firstName || !form.email || !form.phone) return;
    setStatus('sending');
    try {
      await apiService.submitContact({
        name: `${form.firstName} ${form.lastName}`,
        email: form.email,
        subject: 'Partner Interest Form - Pranayuv',
        message: `
Phone: ${form.phone} (WhatsApp: ${form.whatsapp})
Company: ${form.company}
State: ${form.state}
City: ${form.city}
Pincode: ${form.pincode}
Partnership Type: ${form.partnershipType}
Business Description: ${form.description}
Remark: ${form.remark}
        `.trim(),
      });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 via-indigo-900 to-blue-900 py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="inline-block px-6 py-2 bg-white/10 border border-white/20 rounded-full text-white text-sm font-bold mb-6">
            Partnership Program
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Partner With Us
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
            Collaborate with Pranayuv for better healthcare outcomes. Let's transform patient care together.
          </motion.p>
          <motion.a initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} href="#partner-form"
            className="inline-flex items-center gap-2 px-8 py-4 bg-teal-500 hover:bg-teal-400 text-white font-black rounded-2xl transition-all shadow-xl shadow-blue-900/40 hover:-translate-y-0.5"
          >
            Get Started <ChevronRight className="w-5 h-5" />
          </motion.a>
        </div>
      </section>

      {/* Partnership Types */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6">
            <p className="text-teal-500 font-black uppercase tracking-widest text-sm mb-3">Who Can Join Us?</p>
            <h2 className="text-4xl font-black text-slate-900 mb-4">Partnership Opportunities with Pranayuv</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Enjoy the flexibility to collaborate with us in ways that suit your specific requirements.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PARTNERSHIPS.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center mb-4">
                  <p.icon className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="font-black text-slate-900 mb-2">{p.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Steps */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-teal-500 font-black uppercase tracking-widest text-sm mb-3">Excited to Begin?</p>
            <h2 className="text-4xl font-black text-slate-900">Get Started with Pranayuv in Three Easy Steps</h2>
          </div>
          <div className="space-y-6">
            {STEPS.map((s, i) => (
              <motion.div key={s.num} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="flex gap-6 items-start bg-slate-50 rounded-3xl p-6 border border-slate-100"
              >
                <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center text-2xl font-black shrink-0">
                  {s.num}
                </div>
                <div>
                  <h3 className="font-black text-slate-900 text-lg mb-2">{s.title}</h3>
                  <p className="text-slate-500 leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="partner-form" className="py-20 px-6 bg-slate-50">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-black text-slate-900 mb-3">Partner Interest Form</h2>
            <p className="text-slate-500">Fill out the form below, and our team will reach out to you soon.</p>
          </div>

          {status === 'success' ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Your partnership request has been sent!</h3>
              <p className="text-slate-500">Our team will reach out to you shortly.</p>
            </motion.div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="text" placeholder="First Name *" value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm" />
                </div>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="text" placeholder="Last Name" value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm" />
                </div>
              </div>
              <div className="relative">
                <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="email" placeholder="Email *" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm" />
              </div>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="tel" placeholder="Phone Number *" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-600 mb-2">Is this phone number associated with WhatsApp?</p>
                <div className="flex gap-4">
                  {['Yes', 'No'].map(opt => (
                    <label key={opt} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="whatsapp" value={opt} checked={form.whatsapp === opt} onChange={e => setForm({ ...form, whatsapp: e.target.value })} className="accent-teal-500" />
                      <span className="text-sm font-semibold text-slate-700">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="relative">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="text" placeholder="Company / Organisation" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm" />
              </div>
              <select value={form.state} onChange={e => setForm({ ...form, state: e.target.value })}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm text-slate-600">
                <option value="">Select State</option>
                {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="City" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm" />
                <input type="text" placeholder="Pincode" value={form.pincode} onChange={e => setForm({ ...form, pincode: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm" />
              </div>
              <select value={form.partnershipType} onChange={e => setForm({ ...form, partnershipType: e.target.value })}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm text-slate-600">
                <option value="">Partnership Type</option>
                {PARTNERSHIP_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <textarea placeholder="Brief Description of Your Business / Service" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm resize-none" />
              <textarea placeholder="Remark" value={form.remark} onChange={e => setForm({ ...form, remark: e.target.value })} rows={2}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm resize-none" />
              {status === 'error' && <p className="text-red-500 text-xs font-bold">Something went wrong. Please try again.</p>}
              <button onClick={handleSubmit} disabled={status === 'sending' || !form.firstName || !form.email || !form.phone}
                className="w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-black rounded-2xl transition-all shadow-lg shadow-indigo-600/20"
              >
                {status === 'sending' ? 'Submitting...' : <><Send className="w-4 h-4" /> Submit</>}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default PartnerWithUs;