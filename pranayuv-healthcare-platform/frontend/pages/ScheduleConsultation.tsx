import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, AtSign, Phone, Building2, Send, CheckCircle, MessageCircle } from 'lucide-react';
import { apiService } from '../services/apiService';

const TIME_SLOTS = [
  '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '2:00 PM', '3:00 PM',
  '4:00 PM', '5:00 PM',
];

const CONSULTATION_TYPES = [
  { label: 'Product Demo', desc: 'See our products in action' },
  { label: 'Technical Support', desc: 'Get help with your equipment' },
  { label: 'Sales Inquiry', desc: 'Pricing and bulk orders' },
  { label: 'Partnership Discussion', desc: 'Explore collaboration' },
  { label: 'General Consultation', desc: 'Any other queries' },
];

const ScheduleConsultation: React.FC = () => {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    company: '', consultationType: '', date: '', timeSlot: '', message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async () => {
    if (!form.firstName || !form.email || !form.phone || !form.consultationType) return;
    setStatus('sending');
    try {
      await apiService.submitContact({
        name: `${form.firstName} ${form.lastName}`,
        email: form.email,
        subject: `Schedule Consultation: ${form.consultationType}`,
        message: `
Phone: ${form.phone}
Company: ${form.company}
Consultation Type: ${form.consultationType}
Preferred Date: ${form.date}
Preferred Time: ${form.timeSlot}
Message: ${form.message}
        `.trim(),
      });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="inline-block px-6 py-2 bg-white/10 border border-white/20 rounded-full text-white text-sm font-bold mb-6">
            Free Consultation
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Schedule a Consultation
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-blue-100 max-w-2xl mx-auto">
            Book a free consultation with our healthcare equipment experts. We'll help you find the right solutions for your needs.
          </motion.p>
        </div>
      </section>

      {/* Why Consult */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Calendar, title: 'Flexible Scheduling', desc: 'Choose a date and time that works best for you' },
              { icon: MessageCircle, title: 'Expert Guidance', desc: 'Talk directly with our healthcare equipment specialists' },
              { icon: CheckCircle, title: 'No Obligation', desc: 'Free consultation with zero commitment required' },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="font-black text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 px-6">
        <div className="max-w-2xl mx-auto">
          {status === 'success' ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Consultation Booked!</h3>
              <p className="text-slate-500 mb-2">We've received your request and will confirm your appointment shortly.</p>
              <p className="text-slate-400 text-sm">A confirmation will be sent to <span className="font-bold text-slate-600">{form.email}</span></p>
              <button onClick={() => setStatus('idle')} className="mt-6 text-blue-600 font-bold text-sm hover:underline">Book another consultation</button>
            </motion.div>
          ) : (
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-5">
              <h2 className="text-2xl font-black text-slate-900 mb-6">Book Your Free Consultation</h2>

              {/* Name */}
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="text" placeholder="First Name *" value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none text-sm" />
                </div>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="text" placeholder="Last Name" value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none text-sm" />
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="email" placeholder="Email *" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none text-sm" />
                </div>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="tel" placeholder="Phone *" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none text-sm" />
                </div>
              </div>

              {/* Company */}
              <div className="relative">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="text" placeholder="Hospital / Organisation" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none text-sm" />
              </div>

              {/* Consultation Type */}
              <div>
                <p className="text-sm font-bold text-slate-700 mb-3">Consultation Type *</p>
                <div className="grid grid-cols-1 gap-2">
                  {CONSULTATION_TYPES.map(type => (
                    <label key={type.label} className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${form.consultationType === type.label ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-slate-300'}`}>
                      <input type="radio" name="consultationType" value={type.label} checked={form.consultationType === type.label} onChange={e => setForm({ ...form, consultationType: e.target.value })} className="accent-blue-600" />
                      <div>
                        <p className="text-sm font-bold text-slate-800">{type.label}</p>
                        <p className="text-xs text-slate-400">{type.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} min={new Date().toISOString().split('T')[0]}
                    className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none text-sm text-slate-600" />
                </div>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <select value={form.timeSlot} onChange={e => setForm({ ...form, timeSlot: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none text-sm text-slate-600">
                    <option value="">Select Time</option>
                    {TIME_SLOTS.map(slot => <option key={slot} value={slot}>{slot}</option>)}
                  </select>
                </div>
              </div>

              {/* Message */}
              <textarea placeholder="Tell us more about your requirements (optional)" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={3}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none text-sm resize-none" />

              {status === 'error' && <p className="text-red-500 text-xs font-bold">Something went wrong. Please try again or email sales@pranayuv.com</p>}

              <button onClick={handleSubmit} disabled={status === 'sending' || !form.firstName || !form.email || !form.phone || !form.consultationType}
                className="w-full flex items-center justify-center gap-2 py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-black rounded-2xl transition-all shadow-lg shadow-blue-600/20">
                {status === 'sending' ? 'Booking...' : <><Send className="w-4 h-4" /> Book Consultation</>}
              </button>
              <p className="text-xs text-slate-400 text-center">We'll confirm your appointment via email at <span className="font-bold text-slate-500">sales@pranayuv.com</span></p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ScheduleConsultation;