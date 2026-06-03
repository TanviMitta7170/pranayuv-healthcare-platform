import React from 'react';
import { motion } from 'framer-motion';

const Partners: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section 3 - Incubated At */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-3xl font-bold text-blue-500 mb-2">Incubated At</h3>
          <div className="w-16 h-1 bg-blue-400 mx-auto mb-3 rounded-full" />
          <p className="text-slate-500 text-sm mb-10">Proudly supported by leading innovation centers</p>
          <div className="flex flex-wrap items-center justify-center gap-16">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <img
                src="/assets/siddhartha.png"
                alt="Siddhartha Academy of Higher Education"
                className="h-20 object-contain"
              />
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <img
                src="/assets/amtz.png"
                alt="AMTZ - Andhra MedTech Zone"
                className="h-20 object-contain"
              />
            </motion.div>
          </div>
        </motion.div>

        <div className="w-full h-px bg-slate-100 mb-16" />

        {/* Section 4 - Certified With */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold text-blue-500 mb-2">Certified With</h3>
          <div className="w-16 h-1 bg-blue-400 mx-auto mb-3 rounded-full" />
          <p className="text-slate-500 text-sm mb-10">Recognized by premier healthcare certification authorities</p>
          <div className="flex flex-wrap items-center justify-center gap-16">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <img
                src="/assets/msme.png"
                alt="MSME - Micro Small and Medium Enterprises"
                className="h-24 object-contain"
              />
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <img
                src="/assets/startupindia.png"
                alt="Startup India"
                className="h-24 object-contain"
              />
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <img
                src="/assets/aicte.png"
                alt="AICTE"
                className="h-24 object-contain"
              />
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Partners;