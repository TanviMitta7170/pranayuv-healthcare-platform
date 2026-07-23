import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, TrendingUp, MapPin, Megaphone, GraduationCap, Wrench, Star, Send, User, AtSign, Phone, Building2, ChevronRight } from 'lucide-react';
import { apiService } from '../services/apiService';

const BENEFITS = [
  {
    icon: TrendingUp,
    title: 'Attractive Profit Margins',
    desc: 'Our competitive pricing and attractive profit margins ensure that your dealership remains profitable. We aim to provide a mutually beneficial partnership that rewards your efforts.',
  },
  {
    icon: MapPin,
    title: 'Exclusive Territory',
    desc: 'Enjoy the advantage of an exclusive territory, minimizing competition and maximizing your potential customer base. This ensures a focused and profitable business environment.',
  },
  {
    icon: Megaphone,
    title: 'Marketing Assistance',
    desc: 'Benefit from our robust marketing strategies and materials. We provide promotional content, advertising support, and co-marketing opportunities to attract and retain customers.',
  },
  {
    icon: GraduationCap,
    title: 'Extensive Training and Support',
    desc: 'Our comprehensive training programs cover everything from product knowledge to sales techniques and customer service. Ongoing support ensures you\'re always equipped to succeed.',
  },
  {
    icon: Wrench,
    title: 'Service and Spare Parts Support',
    desc: 'Ensure customer satisfaction with our comprehensive service and spare parts support. We provide a reliable supply of spare parts and technical assistance.',
  },
  {
    icon: Star,
    title: 'Strong Brand Reputation',
    desc: 'Leverage the strength of the Pranayuv brand. Our reputation for quality and innovation in healthcare equipment enhances your dealership\'s credibility.',
  },
];

const STEPS = [
  {
    num: '1',
    title: 'Fill Out the Dealer Interest Form',
    desc: 'Complete the form below with your details and business information. This helps us understand your background and interest in becoming a Pranayuv dealer.',
  },
  {
    num: '2',
    title: 'Pranayuv Team Will Contact You',
    desc: 'After reviewing your interest form, our team will reach out to discuss your submission, answer any questions, and provide more information about the dealership program.',
  },
  {
    num: '3',
    title: 'Set Up Your Store',
    desc: 'Once approved, you will begin setting up your Pranayuv dealership. We provide full support, including training, marketing materials, and guidance on showroom setup.',
  },
];

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Puducherry', 'Chandigarh',
];

const BecomeADealer: React.FC = () => {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', whatsapp: '',
    company: '', state: '', city: '', pincode: '', remark: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async () => {
    if (!form.firstName || !form.email || !form.phone) return;
    setStatus('sending');
    try {
      await apiService.submitContact({
        name: `${form.firstName} ${form.lastName}`,
        email: form.email,
        subject: 'Dealer Interest Form - Pranayuv',
        message: `
Phone: ${form.phone} (WhatsApp: ${form.whatsapp})
Company: ${form.company}
State: ${form.state}
City: ${form.city}
Pincode: ${form.pincode}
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
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="inline-block px-6 py-2 bg-white/10 border border-white/20 rounded-full text-white text-sm font-bold mb-6">
            Business Opportunity
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Become a Dealer
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
            Elevate your business with Pranayuv. Join our dealership network and be a part of revolutionizing healthcare equipment delivery.
          </motion.p>
          <motion.a initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} href="#dealer-form"
            className="inline-flex items-center gap-2 px-8 py-4 bg-teal-500 hover:bg-teal-400 text-white font-black rounded-2xl transition-all shadow-xl shadow-blue-900/40 hover:-translate-y-0.5"
          >
            Get Started <ChevronRight className="w-5 h-5" />
          </motion.a>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Dealership Benefits</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Becoming a Pranayuv dealer comes with a host of benefits designed to ensure your success and support your growth.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((b, i) => (
              <motion.div key={b.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 bg-teal-100 rounded-2xl flex items-center justify-center mb-4">
                  <b.icon className="w-6 h-6 text-teal-500" />
                </div>
                <h3 className="font-black text-slate-900 mb-2">{b.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{b.desc}</p>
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
            <h2 className="text-4xl font-black text-slate-900">Kickstart Your Dealership in Three Easy Steps!</h2>
          </div>
          <div className="space-y-6">
            {STEPS.map((s, i) => (
              <motion.div key={s.num} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="flex gap-6 items-start bg-slate-50 rounded-3xl p-6 border border-slate-100"
              >
                <div className="w-14 h-14 bg-teal-500 text-white rounded-2xl flex items-center justify-center text-2xl font-black shrink-0">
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
      <section id="dealer-form" className="py-20 px-6 bg-slate-50">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-black text-slate-900 mb-3">Dealer Interest Form</h2>
            <p className="text-slate-500">Fill out the form below, and our team will reach out to you soon.</p>
          </div>

          {status === 'success' ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Your dealership request has been sent!</h3>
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
                <input type="text" placeholder="Company" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })}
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
              <textarea placeholder="Remark" value={form.remark} onChange={e => setForm({ ...form, remark: e.target.value })} rows={3}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm resize-none" />
              {status === 'error' && <p className="text-red-500 text-xs font-bold">Something went wrong. Please try again.</p>}
              <button onClick={handleSubmit} disabled={status === 'sending' || !form.firstName || !form.email || !form.phone}
                className="w-full flex items-center justify-center gap-2 py-4 bg-teal-500 hover:bg-teal-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-black rounded-2xl transition-all shadow-lg shadow-teal-500/20"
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

export default BecomeADealer;