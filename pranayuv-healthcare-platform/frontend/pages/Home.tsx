import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Products from '../components/Products';
import Updates from '../components/Updates';
import FeaturedProducts from '../components/FeaturedProducts';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import BMICalculator from '../components/BMICalculator';
import Partners from '../components/Partners';

const Home: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen"
    >
      {/* Hero Section */}
      <motion.div variants={itemVariants}>
        <Hero />
      </motion.div>

      {/* REN360 + Ayuv Bed Section */}
      <motion.div variants={itemVariants}>
        <FeaturedProducts />
      </motion.div>

      {/* Features Section */}
      <motion.div variants={itemVariants}>
        <Features />
      </motion.div>

      {/* BMI Calculator Section */}
      <motion.div variants={itemVariants}>
        <BMICalculator />
      </motion.div>

      {/* Products Section */}
      <motion.div variants={itemVariants}>
        <Products />
      </motion.div>

      {/* Call to Action Section */}
      <motion.section
        variants={itemVariants}
        className="py-20 bg-gradient-to-br from-teal-500 via-teal-600 to-blue-800 relative overflow-hidden"
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute top-0 left-0 w-full h-full"
            style={{
              backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          ></div>
        </div>
        
        {/* Floating Orbs */}
        <motion.div
          className="absolute top-10 right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-10 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl"
          animate={{
            y: [0, 20, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
              Ready to Transform Healthcare?
            </h2>
            <p className="text-teal-100 text-lg mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
              Join thousands of healthcare providers and patients who trust Pranayuv for their medical technology needs. Experience the future of healthcare today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="group px-10 py-4 bg-white text-teal-500 rounded-2xl font-extrabold shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all flex items-center gap-3"
              >
                Get Started Today
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/products"
                className="px-10 py-4 bg-teal-600 text-white border-2 border-white/30 rounded-2xl font-extrabold hover:bg-blue-800 hover:border-white/50 transition-all"
              >
                Explore Products
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Updates Section */}
      <motion.div variants={itemVariants}>
        <Updates />
      </motion.div>

      {/* Partners - Incubated At & Certified With */}
      <motion.div variants={itemVariants}>
        <Partners />
      </motion.div>

      {/* Statistics Section */}
      <motion.section
        variants={itemVariants}
        className="py-20 bg-slate-50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Trusted by Healthcare Leaders
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Our innovative solutions are making a real impact in healthcare worldwide
            </p>
          </motion.div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default Home;
