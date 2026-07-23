import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, Brain, Stethoscope, Heart, Microscope, Pill, 
  Shield, Zap, Clock, CheckCircle, ArrowRight, TrendingUp 
} from 'lucide-react';

const Services: React.FC = () => {
  const [activeService, setActiveService] = useState(0);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const services = [
    {
      icon: Activity,
      title: 'Real-Time Health Monitoring',
      description: 'Continuous vital signs tracking with AI-powered anomaly detection',
      features: [
        'Heart rate, BP, SpO2, temperature monitoring',
        'Real-time alerts for critical conditions',
        'Predictive health analytics',
        'Cloud-based data storage & analysis'
      ],
      color: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-50',
      textColor: 'text-red-600'
    },
    {
      icon: Brain,
      title: 'AI-Powered Diagnostics',
      description: 'Advanced machine learning for accurate disease prediction and diagnosis',
      features: [
        'Early disease detection algorithms',
        'Medical image analysis',
        'Symptom-based diagnosis assistance',
        'Personalized treatment recommendations'
      ],
      color: 'from-purple-500 to-indigo-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    },
    {
      icon: Stethoscope,
      title: 'Telemedicine Solutions',
      description: 'Connect patients with healthcare providers remotely with ease',
      features: [
        'HD video consultations',
        'Digital prescription management',
        'Electronic health records',
        'Secure messaging platform'
      ],
      color: 'from-teal-400 to-cyan-500',
      bgColor: 'bg-teal-50',
      textColor: 'text-teal-500'
    },
    {
      icon: Heart,
      title: 'Cardiac Care Platform',
      description: 'Specialized cardiovascular monitoring and management system',
      features: [
        'ECG analysis and interpretation',
        'Arrhythmia detection',
        'Heart failure risk assessment',
        '24/7 cardiac event monitoring'
      ],
      color: 'from-rose-500 to-red-500',
      bgColor: 'bg-rose-50',
      textColor: 'text-rose-600'
    },
    {
      icon: Microscope,
      title: 'Lab Integration',
      description: 'Seamless laboratory management and result analysis',
      features: [
        'Automated test result processing',
        'Quality control systems',
        'Integration with lab equipment',
        'Report generation and distribution'
      ],
      color: 'from-teal-500 to-green-500',
      bgColor: 'bg-teal-50',
      textColor: 'text-teal-600'
    },
    {
      icon: Pill,
      title: 'Medication Management',
      description: 'Smart medication tracking and adherence monitoring',
      features: [
        'Automated refill reminders',
        'Drug interaction checking',
        'Dosage tracking',
        'Adherence analytics'
      ],
      color: 'from-orange-500 to-amber-500',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600'
    }
  ];

  const benefits = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Real-time data processing and instant insights',
      color: 'text-yellow-600'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'HIPAA compliant with end-to-end encryption',
      color: 'text-teal-500'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock technical and medical support',
      color: 'text-green-600'
    },
    {
      icon: TrendingUp,
      title: 'Scalable',
      description: 'Grows with your healthcare facility needs',
      color: 'text-purple-600'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Consultation',
      description: 'We understand your specific healthcare needs and challenges'
    },
    {
      step: '02',
      title: 'Solution Design',
      description: 'Custom solution architecture tailored to your requirements'
    },
    {
      step: '03',
      title: 'Implementation',
      description: 'Seamless deployment with minimal disruption to operations'
    },
    {
      step: '04',
      title: 'Training',
      description: 'Comprehensive staff training and onboarding programs'
    },
    {
      step: '05',
      title: 'Support',
      description: 'Ongoing maintenance, updates, and 24/7 technical support'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="relative pt-32 pb-20 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '50px 50px'
          }} />
        </div>

        <motion.div
          className="absolute top-20 right-10 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="inline-block px-6 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-bold mb-6"
            >
              Our Services
            </motion.span>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
              Comprehensive Healthcare{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Technology Solutions
              </span>
            </h1>
            <p className="text-xl text-teal-100 leading-relaxed">
              From real-time monitoring to AI-powered diagnostics, we provide end-to-end healthcare technology solutions that transform patient care.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Main Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Our Core Services
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Cutting-edge technology meets compassionate care
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                onClick={() => setActiveService(index)}
                className={`cursor-pointer p-8 rounded-3xl border-2 transition-all ${
                  activeService === index
                    ? 'border-teal-400 shadow-2xl shadow-teal-400/20 bg-gradient-to-br from-teal-50 to-white'
                    : 'border-slate-100 shadow-lg hover:border-teal-200 bg-white'
                }`}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                
                <div className="space-y-3">
                  {service.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-start gap-3">
                      <CheckCircle className={`w-5 h-5 ${service.textColor} flex-shrink-0 mt-0.5`} />
                      <span className="text-slate-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <button className={`mt-6 w-full py-3 ${service.bgColor} ${service.textColor} rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2 group`}>
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Why Choose Pranayuv?
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Experience the advantages of next-generation healthcare technology
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all text-center border border-slate-100"
              >
                <div className={`w-16 h-16 mx-auto mb-6 bg-slate-50 rounded-2xl flex items-center justify-center`}>
                  <benefit.icon className={`w-8 h-8 ${benefit.color}`} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{benefit.title}</h3>
                <p className="text-slate-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Our Implementation Process
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              A seamless journey from consultation to full deployment
            </p>
          </motion.div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-blue-400 to-teal-500" style={{ top: '4rem' }} />

            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
              {process.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="bg-white p-6 rounded-3xl shadow-lg border-2 border-teal-100 hover:shadow-2xl transition-all">
                    <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-blue-800 rounded-2xl flex items-center justify-center mb-4 mx-auto text-white text-2xl font-black">
                      {item.step}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2 text-center">{item.title}</h3>
                    <p className="text-slate-600 text-sm text-center leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        id="schedule-consultation"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="py-20 bg-gradient-to-br from-teal-500 to-purple-600 relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }} />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Healthcare?
          </h2>
          <p className="text-teal-100 text-lg mb-10 leading-relaxed">
            Let's discuss how our solutions can revolutionize your healthcare delivery
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/schedule-consultation" className="px-10 py-4 bg-white text-teal-500 rounded-2xl font-bold shadow-xl hover:-translate-y-1 transition-all">
              Schedule Consultation
            </a>
            <button className="px-10 py-4 bg-teal-600 border-2 border-white text-white rounded-2xl font-bold hover:bg-blue-800 transition-all">
              Download Brochure
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Services;
