import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase, MapPin, Clock, DollarSign, Users, Heart,
  TrendingUp, Award, Coffee, Laptop, ArrowRight, Search, Filter,
  Send, User, AtSign, Phone as PhoneIcon
} from 'lucide-react';
import { apiService } from '../services/apiService';

const Career: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [resumeForm, setResumeForm] = useState({ name: '', email: '', phone: '', position: '', message: '' });
  const [resumeStatus, setResumeStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleResumeSubmit = async () => {
    if (!resumeForm.name || !resumeForm.email) return;
    setResumeStatus('sending');
    try {
      await apiService.submitContact({
        name: resumeForm.name,
        email: resumeForm.email,
        subject: `Career Application: ${resumeForm.position || 'General'}`,
        message: `Phone: ${resumeForm.phone}\nPosition: ${resumeForm.position}\n\n${resumeForm.message}`,
      });
      setResumeStatus('success');
      setResumeForm({ name: '', email: '', phone: '', position: '', message: '' });
    } catch {
      setResumeStatus('error');
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const departments = ['All', 'Engineering', 'Medical', 'Product', 'Sales', 'Operations'];
  const locations = ['Remote', 'Vijayawada'];

  const jobOpenings = [
    {
      id: 6,
      title: 'Healthcare Sales Executive',
      department: 'Sales',
      location: 'Bangalore',
      type: 'Full-time',
      experience: '3+ years',
      salary: '₹20L - ₹35L',
      description: 'Drive sales of our healthcare solutions to hospitals and medical facilities.',
      skills: ['B2B Sales', 'Healthcare Industry', 'CRM', 'Negotiation']
    }
  ];

  const benefits = [
    { icon: Heart, title: 'Health & Wellness', description: 'Comprehensive medical, dental, and vision coverage' },
    { icon: Laptop, title: 'Remote Flexibility', description: 'Work from anywhere with flexible hours' },
    { icon: TrendingUp, title: 'Career Growth', description: 'Continuous learning and development opportunities' },
    { icon: DollarSign, title: 'Competitive Pay', description: 'Industry-leading salaries and equity options' },
    { icon: Coffee, title: 'Work-Life Balance', description: 'Unlimited PTO and wellness programs' },
    { icon: Award, title: 'Recognition', description: 'Performance bonuses and awards' }
  ];

  const values = [
    { title: 'Innovation First', description: 'We encourage bold ideas and creative problem-solving', color: 'from-teal-400 to-cyan-500' },
    { title: 'Patient-Centric', description: 'Every decision considers patient wellbeing', color: 'from-red-500 to-pink-500' },
    { title: 'Collaborative', description: 'We believe in the power of diverse teams', color: 'from-purple-500 to-indigo-500' },
    { title: 'Impact Driven', description: 'We measure success by lives improved', color: 'from-green-500 to-emerald-500' }
  ];

  const filteredJobs = jobOpenings.filter(job => {
    const matchesDepartment = selectedDepartment === 'All' || job.department === selectedDepartment;
    const matchesLocation = selectedLocation === 'All' || job.location === selectedLocation;
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDepartment && matchesLocation && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="relative pt-32 pb-20 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '50px 50px' }} />
        </div>
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1], x: [0, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="inline-block px-6 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-bold mb-6">
              Join Our Team
            </motion.span>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
              Build the Future of{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Healthcare</span>
            </h1>
            <p className="text-xl text-teal-100 leading-relaxed mb-10">
              Join a team of innovators, doctors, and engineers revolutionizing healthcare technology for millions worldwide.
            </p>
            <div className="flex items-center justify-center gap-6 text-white">
              <div className="text-center">
                <div className="text-4xl font-black mb-1">50+</div>
                <div className="text-blue-200 text-sm">Open Positions</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-center">
                <div className="text-4xl font-black mb-1">200+</div>
                <div className="text-blue-200 text-sm">Team Members</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-center">
                <div className="text-4xl font-black mb-1">15+</div>
                <div className="text-blue-200 text-sm">Countries</div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Company Culture */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Our Culture</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">We're building more than products — we're building a movement</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div key={index} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 text-center hover:shadow-2xl transition-all">
                <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center text-white text-2xl font-black`}>{index + 1}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                <p className="text-slate-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Benefits & Perks</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">We invest in our people because they're our greatest asset</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all border border-slate-100">
                <benefit.icon className="w-12 h-12 text-teal-500 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">{benefit.title}</h3>
                <p className="text-slate-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Search */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Open Positions</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">Find your dream role and make an impact</p>
          </motion.div>

          <div className="mb-12 space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input type="text" placeholder="Search by title or keyword..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border-2 border-slate-200 rounded-2xl focus:border-teal-400 focus:outline-none transition-all" />
            </div>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Filter className="w-4 h-4 text-slate-500" />
                  <span className="text-sm font-semibold text-slate-700">Department</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {departments.map((dept) => (
                    <button key={dept} onClick={() => setSelectedDepartment(dept)}
                      className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${selectedDepartment === dept ? 'bg-teal-500 text-white shadow-lg' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                      {dept}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-slate-500" />
                  <span className="text-sm font-semibold text-slate-700">Location</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {locations.map((loc) => (
                    <button key={loc} onClick={() => setSelectedLocation(loc)}
                      className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${selectedLocation === loc ? 'bg-teal-500 text-white shadow-lg' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                      {loc}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {filteredJobs.map((job, index) => (
              <motion.div key={job.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border border-slate-100 group">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 bg-teal-50 text-teal-500 rounded-full text-sm font-semibold">{job.department}</span>
                      <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-sm font-semibold">{job.type}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-teal-500 transition-colors">{job.title}</h3>
                    <p className="text-slate-600 mb-4">{job.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-4">
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{job.location}</span>
                      <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" />{job.experience}</span>
                      <span className="flex items-center gap-1"><DollarSign className="w-4 h-4" />{job.salary}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((skill, idx) => (
                        <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium">{skill}</span>
                      ))}
                    </div>
                  </div>
                  <a href={`mailto:career@pranayuv.com?subject=Application for ${job.title}`}
                    className="px-8 py-4 bg-teal-500 text-white rounded-2xl font-bold hover:bg-teal-600 hover:-translate-y-1 transition-all flex items-center gap-2 self-start lg:self-center group-hover:shadow-xl">
                    Apply Now
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">No positions found</h3>
              <p className="text-slate-600">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA + Resume Form */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="py-20 bg-gradient-to-br from-teal-500 to-purple-600 relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Don't See Your Role?</h2>
            <p className="text-teal-100 text-lg mb-2">We're always looking for exceptional talent. Send us your resume and let's talk!</p>
            <p className="text-blue-200 text-sm">Or email us directly at <span className="font-bold text-white">career@pranayuv.com</span></p>
          </div>

          <div className="bg-white rounded-3xl p-8">
            <h3 className="text-xl font-black text-slate-900 mb-6 text-center">Send Your Resume</h3>
            {resumeStatus === 'success' ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-green-500" />
                </div>
                <h4 className="font-black text-slate-900 mb-2">Application Sent!</h4>
                <p className="text-slate-500 text-sm">We'll review your profile and get back to you soon.</p>
                <button onClick={() => setResumeStatus('idle')} className="mt-4 text-teal-500 font-bold text-sm hover:underline">Submit another</button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="text" placeholder="Full Name *" value={resumeForm.name} onChange={e => setResumeForm({ ...resumeForm, name: e.target.value })}
                      className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm" />
                  </div>
                  <div className="relative">
                    <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="email" placeholder="Email *" value={resumeForm.email} onChange={e => setResumeForm({ ...resumeForm, email: e.target.value })}
                      className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="relative">
                    <PhoneIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="tel" placeholder="Phone Number" value={resumeForm.phone} onChange={e => setResumeForm({ ...resumeForm, phone: e.target.value })}
                      className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm" />
                  </div>
                  <input type="text" placeholder="Position Applying For" value={resumeForm.position} onChange={e => setResumeForm({ ...resumeForm, position: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm" />
                </div>
                <textarea placeholder="Tell us about yourself and share your resume link or LinkedIn profile..." value={resumeForm.message} onChange={e => setResumeForm({ ...resumeForm, message: e.target.value })} rows={4}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm resize-none" />
                {resumeStatus === 'error' && <p className="text-red-500 text-xs font-bold">Something went wrong. Please try again or email career@pranayuv.com directly.</p>}
                <button onClick={handleResumeSubmit} disabled={resumeStatus === 'sending' || !resumeForm.name || !resumeForm.email}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-teal-500 hover:bg-teal-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-black rounded-2xl transition-all">
                  {resumeStatus === 'sending' ? 'Sending...' : <><Send className="w-4 h-4" /> Send Application</>}
                </button>
                <p className="text-xs text-slate-400 text-center">Sends to <span className="font-bold text-slate-500">career@pranayuv.com</span></p>
              </div>
            )}
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Career;