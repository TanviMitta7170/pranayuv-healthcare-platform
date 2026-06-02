import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Heart, Users, Award, TrendingUp, Globe, Shield } from 'lucide-react';

const About: React.FC = () => {
  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
  };

  const floatY = {
    animate: {
      y: [0, -10, 0],
      transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' }
    }
  };

  const team = [
    {
      name: 'Dr. ABc',
      role: 'Chief Medical Officer',
      image: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=2563eb&color=fff&size=200',
      bio: '15+ years in healthcare innovation'
    },
    {
      name: 'XYZ',
      role: 'CTO',
      image: 'https://ui-avatars.com/api/?name=Michael+Chen&background=0891b2&color=fff&size=200',
      bio: 'AI & IoT expert with 20+ patents'
    },
    {
      name: 'Dr. xyz',
      role: 'Head of Research',
      image: 'https://ui-avatars.com/api/?name=Priya+Patel&background=7c3aed&color=fff&size=200',
      bio: 'Published researcher in medical tech'
    },
    {
      name: 'Complete Name',
      role: 'VP of Operations',
      image: 'https://ui-avatars.com/api/?name=James+Williams&background=16a34a&color=fff&size=200',
      bio: 'Scaling healthcare solutions globally'
    }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Patient-First',
      description: 'Every decision we make prioritizes patient wellbeing and healthcare outcomes.',
      color: 'from-red-500 to-pink-500'
    },
    {
      icon: Shield,
      title: 'Trust & Security',
      description: 'HIPAA-compliant systems with military-grade encryption protecting patient data.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'Constantly pushing boundaries with cutting-edge AI, IoT, and medical technology.',
      color: 'from-purple-500 to-indigo-500'
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Making quality healthcare accessible to communities worldwide.',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <motion.div
          className="absolute -top-24 -right-16 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl"
          variants={floatY}
          animate="animate"
        />
        <motion.div
          className="absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl"
          variants={floatY}
          animate="animate"
        />
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)',
          backgroundSize: '36px 36px'
        }} />

        <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-semibold text-blue-100">
                About Pranayuv
              </span>
              <h1 className="mt-6 text-5xl md:text-7xl font-black leading-tight">
                Building the next era of{' '}
                <span className="bg-gradient-to-r from-blue-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                  intelligent healthcare
                </span>
              </h1>
              <p className="mt-6 text-lg text-slate-200 max-w-xl">
                Transforming healthcare through cutting-edge technology and compassionate design. From student vision to industry innovation - discover how we're reshaping the future of medical care.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {['AI Diagnostics', 'IoT Devices', 'Secure Data', 'Global Reach'].map((pill) => (
                  <span key={pill} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-200">
                    {pill}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeIn} className="relative">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/20 to-cyan-400/20 blur-2xl" />
              <div className="relative grid gap-4 p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur">
                {[
                  { icon: Target, title: 'Precision Care', text: 'Real-time insights with clinical-grade accuracy.' },
                  { icon: Shield, title: 'Privacy by Design', text: 'HIPAA-ready infrastructure and encryption.' },
                  { icon: TrendingUp, title: 'Outcome Focused', text: 'Measurable improvements across care pathways.' }
                ].map((item) => (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    className="flex gap-4 p-4 rounded-2xl bg-slate-900/60 border border-white/10"
                  >
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                      <item.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">{item.title}</div>
                      <div className="text-sm text-slate-300">{item.text}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 gap-8">
            <motion.div variants={fadeUp} className="rounded-3xl p-10 bg-gradient-to-br from-blue-500/10 via-blue-500/5 to-transparent border border-blue-500/20">
              <Target className="h-12 w-12 text-blue-300" />
              <h2 className="mt-5 text-3xl font-bold">Our Mission</h2>
              <p className="mt-4 text-slate-300 leading-relaxed">
                At Pranayuv, we envision a world where healthcare is smarter, more compassionate, and accessible to all. We're on a mission to build innovative wellness products that are both technologically advanced and affordable.
              </p>
            </motion.div>
            <motion.div variants={fadeUp} className="rounded-3xl p-10 bg-gradient-to-br from-purple-500/10 via-fuchsia-500/5 to-transparent border border-purple-500/20">
              <Eye className="h-12 w-12 text-purple-300" />
              <h2 className="mt-5 text-3xl font-bold">Our Vision</h2>
              <p className="mt-4 text-slate-300 leading-relaxed">
                To lead in healthcare innovation, transforming lives through smart medical technology. We envision a future where everyone has access to personalized, efficient, and compassionate care that enhances well-being.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold">Our Core Values</h2>
            <p className="mt-4 text-slate-300 text-lg max-w-2xl mx-auto">
              The principles that guide every decision and innovation at Pranayuv.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="group rounded-3xl p-7 bg-slate-900/60 border border-white/10 hover:border-white/20 transition"
              >
                <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-6`}> 
                  <value.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold">{value.title}</h3>
                <p className="mt-3 text-slate-300 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold">Our Story</h2>
            <p className="mt-4 text-slate-300 text-lg max-w-3xl mx-auto">
              Transforming healthcare through cutting-edge technology and compassionate design. From student vision to industry innovation - discover how we're reshaping the future of medical care.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'The Beginning',
                description: 'Founded in April 2025 by P.S. Rama Krishna, starting as a student-led initiative in the labs of Siddhartha Academy.'
              },
              {
                title: 'Innovation',
                description: 'Developed the Ayuv Hybrid Convertible Bed - a smart bed-to-wheelchair system with IoT monitoring and automated sanitation.'
              },
              {
                title: 'Growth',
                description: 'Launched AyuvDrop Smart Water Bottle and expanded our mission to create multiple healthcare solutions.'
              }
            ].map((item) => (
              <motion.div key={item.title} variants={fadeUp} className="rounded-3xl p-7 bg-white/5 border border-white/10">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-slate-300">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mt-10 rounded-3xl p-8 bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-transparent border border-blue-500/20 text-center">
            <p className="text-slate-200 text-lg">
              From a bold student idea to a purpose-driven company creating real-world healthcare solutions - our journey continues with each innovation making healthcare more accessible and intelligent.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold">Meet Our Leaders</h2>
            <p className="mt-4 text-slate-300 text-lg max-w-2xl mx-auto">
              Visionaries combining medical expertise with technological innovation.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <motion.div key={member.name} variants={fadeUp} whileHover={{ y: -8 }} className="rounded-3xl overflow-hidden bg-slate-900/70 border border-white/10">
                <div className="aspect-square bg-gradient-to-br from-slate-800 to-slate-900">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-lg font-semibold">{member.name}</h3>
                  <p className="text-cyan-300 text-sm font-medium mt-1">{member.role}</p>
                  <p className="text-slate-300 text-sm mt-3">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
