import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BMIResult {
  bmi: number;
  category: string;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
  foods: string[];
  avoid: string[];
  tips: string[];
}

const getBMIResult = (bmi: number): BMIResult => {
  if (bmi < 18.5) return {
    bmi,
    category: 'Underweight',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    description: 'Your BMI indicates you are underweight. Focus on nutrient-dense foods to reach a healthy weight.',
    foods: ['Nuts & nut butters', 'Avocados', 'Whole grains (rice, oats)', 'Lean proteins (chicken, eggs, fish)', 'Dairy (milk, cheese, yogurt)', 'Legumes (lentils, chickpeas)', 'Healthy oils (olive oil, coconut oil)'],
    avoid: ['Skipping meals', 'Excessive caffeine', 'Empty calorie junk food'],
    tips: ['Eat 5-6 smaller meals per day', 'Add protein shakes if needed', 'Do strength training to build muscle', 'Consult a dietitian for a personalized plan'],
  };
  if (bmi < 25) return {
    bmi,
    category: 'Normal Weight',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    description: 'Excellent! Your BMI is in the healthy range. Maintain your lifestyle with balanced nutrition and regular activity.',
    foods: ['Colorful vegetables & fruits', 'Whole grains', 'Lean proteins', 'Low-fat dairy', 'Legumes & pulses', 'Healthy fats (nuts, seeds)', 'Plenty of water'],
    avoid: ['Excessive sugar & processed foods', 'Trans fats', 'Alcohol in excess'],
    tips: ['Maintain 150 min/week of moderate exercise', 'Stay hydrated (8 glasses/day)', 'Get 7-8 hours of sleep', 'Regular health checkups'],
  };
  if (bmi < 30) return {
    bmi,
    category: 'Overweight',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    description: 'Your BMI is slightly above the healthy range. Small lifestyle changes can make a big difference.',
    foods: ['High-fiber vegetables (broccoli, spinach)', 'Low-sugar fruits (berries, apples)', 'Lean proteins (fish, tofu)', 'Whole grains in moderation', 'Green tea', 'Low-fat dairy'],
    avoid: ['Sugary drinks & sodas', 'Fried & processed foods', 'White bread & refined carbs', 'Late-night eating'],
    tips: ['Reduce portion sizes by 20%', 'Walk 30 minutes daily', 'Drink water before meals', 'Track your food intake', 'Limit screen time while eating'],
  };
  return {
    bmi,
    category: 'Obese',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    description: 'Your BMI indicates obesity. Please consult a healthcare professional for a personalized weight management plan.',
    foods: ['Non-starchy vegetables (cucumber, tomatoes)', 'High-protein foods (egg whites, chicken)', 'Low-glycemic fruits', 'Fiber-rich legumes', 'Herbal teas', 'Soups & broths'],
    avoid: ['All sugary beverages', 'Fast food & deep fried items', 'High-calorie snacks', 'Refined carbohydrates', 'Alcohol'],
    tips: ['Consult a doctor or dietitian', 'Start with low-impact exercise (swimming, walking)', 'Set realistic weight loss goals (0.5kg/week)', 'Join a support group', 'Consider medical guidance'],
  };
};

const BMICalculator: React.FC = () => {
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [heightFt, setHeightFt] = useState('');
  const [heightIn, setHeightIn] = useState('');
  const [result, setResult] = useState<BMIResult | null>(null);
  const [calculating, setCalculating] = useState(false);
  const [activeTab, setActiveTab] = useState<'foods' | 'avoid' | 'tips'>('foods');

  const calculateBMI = () => {
    setCalculating(true);
    setTimeout(() => {
      let bmi = 0;
      if (unit === 'metric') {
        const h = parseFloat(height) / 100;
        const w = parseFloat(weight);
        if (h > 0 && w > 0) bmi = w / (h * h);
      } else {
        const h = (parseFloat(heightFt) * 12) + parseFloat(heightIn || '0');
        const w = parseFloat(weight);
        if (h > 0 && w > 0) bmi = (w / (h * h)) * 703;
      }
      if (bmi > 0) setResult(getBMIResult(Math.round(bmi * 10) / 10));
      setCalculating(false);
    }, 800);
  };

  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 via-blue-50/30 to-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-green-100/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-sm font-bold rounded-full uppercase tracking-widest mb-4">
            Health Tool
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            BMI Calculator
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Calculate your Body Mass Index and get personalized health recommendations
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Calculator Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 p-8 border border-slate-100"
          >
            {/* Unit Toggle */}
            <div className="flex bg-slate-100 rounded-2xl p-1 mb-8">
              {(['metric', 'imperial'] as const).map((u) => (
                <button
                  key={u}
                  onClick={() => { setUnit(u); setResult(null); }}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${unit === u ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  {u === 'metric' ? 'Metric (cm / kg)' : 'Imperial (ft / lbs)'}
                </button>
              ))}
            </div>

            {/* Inputs */}
            <div className="space-y-5 mb-8">
              {unit === 'metric' ? (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Height (cm)</label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="e.g. 170"
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Height</label>
                  <div className="flex gap-3">
                    <input
                      type="number"
                      value={heightFt}
                      onChange={(e) => setHeightFt(e.target.value)}
                      placeholder="ft"
                      className="w-1/2 px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                    <input
                      type="number"
                      value={heightIn}
                      onChange={(e) => setHeightIn(e.target.value)}
                      placeholder="in"
                      className="w-1/2 px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Weight ({unit === 'metric' ? 'kg' : 'lbs'})
                </label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder={unit === 'metric' ? 'e.g. 70' : 'e.g. 154'}
                  className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <button
              onClick={calculateBMI}
              disabled={calculating}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl transition-all shadow-lg shadow-blue-600/25 hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed text-lg"
            >
              {calculating ? 'Calculating...' : 'Calculate BMI'}
            </button>

            {/* BMI Scale */}
            <div className="mt-8">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">BMI Scale</p>
              <div className="flex rounded-xl overflow-hidden h-3">
                <div className="flex-1 bg-blue-400" />
                <div className="flex-1 bg-green-400" />
                <div className="flex-1 bg-orange-400" />
                <div className="flex-1 bg-red-400" />
              </div>
              <div className="flex justify-between text-xs text-slate-400 mt-1 font-medium">
                <span>Underweight</span>
                <span>Normal</span>
                <span>Overweight</span>
                <span>Obese</span>
              </div>
            </div>
          </motion.div>

          {/* Result Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <AnimatePresence mode="wait">
              {!result ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center bg-white rounded-3xl shadow-xl shadow-slate-200/60 p-8 border border-slate-100 text-center min-h-[400px]"
                >
                  <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-700 mb-2">Your Results Appear Here</h3>
                  <p className="text-slate-400">Enter your height and weight to get your BMI score and personalized health recommendations.</p>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className={`bg-white rounded-3xl shadow-xl shadow-slate-200/60 border-2 ${result.borderColor} overflow-hidden`}
                >
                  <div className={`${result.bgColor} p-8 text-center`}>
                    <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Your BMI Score</p>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                      className={`text-7xl font-black ${result.color} mb-2`}
                    >
                      {result.bmi}
                    </motion.div>
                    <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 ${result.color} font-bold text-lg`}>
                      <span>{result.category}</span>
                    </div>
                    <p className="text-slate-600 text-sm mt-3 max-w-xs mx-auto">{result.description}</p>
                  </div>

                  <div className="p-6">
                    <div className="flex bg-slate-100 rounded-xl p-1 mb-5">
                      {([
                        { key: 'foods', label: 'Eat More' },
                        { key: 'avoid', label: 'Avoid' },
                        { key: 'tips', label: 'Tips' },
                      ] as const).map((tab) => (
                        <button
                          key={tab.key}
                          onClick={() => setActiveTab(tab.key)}
                          className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === tab.key ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'}`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.ul
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-2"
                      >
                        {(activeTab === 'foods' ? result.foods : activeTab === 'avoid' ? result.avoid : result.tips).map((item, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="flex items-start gap-2 text-sm text-slate-700"
                          >
                            <span className={`mt-0.5 w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${result.bgColor} ${result.color}`}>
                              {activeTab === 'avoid' ? '✕' : '✓'}
                            </span>
                            {item}
                          </motion.li>
                        ))}
                      </motion.ul>
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BMICalculator;
