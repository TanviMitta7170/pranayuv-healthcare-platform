import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Clock, Globe, MessageSquare, Linkedin, Instagram } from 'lucide-react';
import { apiService } from '../services/apiService';

const WHATSAPP_NUMBER = '919676448550';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiService.submitContact({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: `Phone: ${formData.phone}\nCompany: ${formData.company}\n\n${formData.message}`,
      });
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', company: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 4000);
    } catch {
      alert('Something went wrong. Please try again.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const offices = [
    {
      city: 'Vijayawada',
      country: 'India',
      address: 'Room 220, EEE Dept, VR SIDDHARTHA ENGINEERING COLLEGE, KANURU, VIJAYAWADA 520007',
      email: 'sale@pranayuv.com',
      hours: 'Mon-Fri: 9AM-6PM IST',
      isHeadquarters: true
    }
  ];

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Us',
      value: 'sales@pranayuv.com',
      description: 'For general inquiries',
      color: 'from-teal-400 to-cyan-500',
      href: 'mailto:sales@pranayuv.com'
    },
    {
      icon: Phone,
      title: 'Call Us',
      value: '+91 9676448550',
      description: 'Mon-Fri: 9AM-6PM IST',
      color: 'from-green-500 to-emerald-500',
      href: 'tel:+919676448550'
    },
    {
      icon: MessageSquare,
      title: 'WhatsApp',
      value: 'Chat with us',
      description: 'Quick support via WhatsApp',
      color: 'from-green-400 to-green-600',
      href: `https://wa.me/${WHATSAPP_NUMBER}`
    },
    {
      icon: Globe,
      title: 'Social Media',
      value: '@team_pranayuv',
      description: 'Connect with us',
      color: 'from-pink-500 to-rose-500',
      href: 'https://www.instagram.com/team_pranayuv/'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="relative pt-32 pb-20 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="inline-block px-6 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-bold mb-6">
              Get In Touch
            </motion.span>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
              Let's Start a{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Conversation</span>
            </h1>
            <p className="text-xl text-teal-100 leading-relaxed">
              Have questions about our solutions? Want to partner with us? We'd love to hear from you.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Contact Methods */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">How Can We Help?</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">Choose the best way to reach us</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <motion.a
                key={index}
                href={method.href}
                target={method.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border border-slate-100 text-center cursor-pointer"
              >
                <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${method.color} rounded-2xl flex items-center justify-center`}>
                  <method.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{method.title}</h3>
                <p className="text-teal-500 font-semibold mb-2">{method.value}</p>
                <p className="text-slate-600 text-sm">{method.description}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & info */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
              <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
                <h3 className="text-3xl font-bold text-slate-900 mb-2">Send us a Message</h3>
                <p className="text-slate-600 mb-8">We'll get back to you within 24 hours</p>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name *</label>
                      <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none transition-all" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address *</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none transition-all" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none transition-all" placeholder="+91 xxxxx xxxxx" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Company</label>
                      <input type="text" name="company" value={formData.company} onChange={handleChange} className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none transition-all" placeholder="Your Company" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Subject *</label>
                    <select name="subject" value={formData.subject} onChange={handleChange} required className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none transition-all">
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="sales">Sales & Partnership</option>
                      <option value="support">Technical Support</option>
                      <option value="demo">Request Demo</option>
                      <option value="career">Career Opportunities</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Message *</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} required rows={6} className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none transition-all resize-none" placeholder="Tell us more about your needs..." />
                  </div>
                  <button type="submit" className="w-full py-4 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-3 group">
                    {submitted ? 'Message Sent!' : 'Send Message'}
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Contact info */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="space-y-8">
              <div className="bg-gradient-to-br from-teal-500 to-purple-600 p-10 rounded-3xl shadow-xl text-white">
                <h3 className="text-3xl font-bold mb-6">Let's Connect</h3>
                <p className="text-teal-100 leading-relaxed mb-8">
                  Whether you're a healthcare provider, a patient, or simply curious about our technology, we're here to help you revolutionize healthcare delivery.
                </p>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold mb-1">Email</div>
                      <a href="mailto:sales@pranayuv.com" className="text-teal-100 hover:text-white transition-colors">sales@pranayuv.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold mb-1">Phone</div>
                      <a href="tel:+919676448550" className="text-teal-100 hover:text-white transition-colors">+91 9676448550</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold mb-1">WhatsApp</div>
                      <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="text-teal-100 hover:text-white transition-colors">Chat with us on WhatsApp</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold mb-1">Business Hours</div>
                      <div className="text-teal-100">Mon-Fri: 9AM-6PM IST</div>
                    </div>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-white/20">
                  <div className="font-semibold mb-4">Follow Us</div>
                  <div className="flex gap-4">
                    <a href="https://www.linkedin.com/company/pranayuv-technologies/posts/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-all">
                      <Linkedin className="w-6 h-6" />
                    </a>
                    <a href="https://www.instagram.com/team_pranayuv/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-all">
                      <Instagram className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
                <h4 className="text-xl font-bold text-slate-900 mb-4">Quick Response Times</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">General Inquiries</span>
                    <span className="font-bold text-teal-500">&lt; 24 hours</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Sales Requests</span>
                    <span className="font-bold text-teal-500">&lt; 4 hours</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Support Tickets</span>
                    <span className="font-bold text-teal-500">&lt; 2 hours</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Emergency Support</span>
                    <span className="font-bold text-red-600">Immediate</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Office Location */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Our Office Location</h2>
          </motion.div>
          <div className="flex justify-center">
            {offices.map((office, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-50 p-7 rounded-3xl hover:shadow-xl transition-all border border-slate-100 relative overflow-hidden group w-full max-w-2xl"
              >
                {office.isHeadquarters && (
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-teal-500 text-white text-xs font-bold rounded-full">HQ</span>
                  </div>
                )}
                <div className="w-12 h-12 bg-teal-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <MapPin className="w-6 h-6 text-teal-500" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-1">{office.city}</h3>
                <p className="text-slate-500 text-sm mb-4">{office.country}</p>
                <div className="space-y-3 text-sm">
                  <p className="text-slate-600">{office.address}</p>
                  <a href="mailto:sales@pranayuv.com" className="text-teal-500 hover:underline">{office.email}</a>
                  <div className="pt-3 border-t border-slate-200">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Clock className="w-4 h-4" />
                      <span className="text-xs">{office.hours}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="rounded-3xl overflow-hidden shadow-xl" style={{ height: '500px' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.6!2d80.6925291!3d16.4852521!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35fbe9829a446d%3A0x3f335a0eaf42794b!2sPRANAYUV%20TECHNOLOGIES!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Pranayuv Technologies Location"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;