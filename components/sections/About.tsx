'use client';
import { motion } from 'framer-motion';

const STATS = [
  { value: '25+', label: 'Years of Experience' },
  { value: '100+', label: 'Enterprise Clients' },
  { value: '2000+', label: 'Team Members' },
  { value: '15+', label: 'Countries Served' },
];

const VALUES = [
  { title: 'Innovation First', desc: 'We embrace emerging technologies to keep our clients ahead of the curve.' },
  { title: 'Client Success', desc: 'Your success is our metric. We measure our impact by your outcomes.' },
  { title: 'Engineering Quality', desc: 'We uphold the highest standards in code quality, testing, and delivery.' },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="absolute -left-64 top-1/2 w-[600px] h-[600px] rounded-full bg-indigo-900/20 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
              Engineering the Future,{' '}
              <span className="text-indigo-400">One Solution at a Time</span>
            </h2>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              Indium Software is a leading technology services company specializing in digital transformation, 
              AI/ML, cloud, data engineering, and quality assurance for global enterprises.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Founded on principles of innovation and engineering excellence, we partner with Fortune 500 
              companies and fast-growing startups to solve complex technology challenges and accelerate 
              their digital journeys.
            </p>

            <div className="flex flex-col gap-4">
              {VALUES.map((v) => (
                <motion.div
                  key={v.title}
                  className="flex gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-white font-semibold text-sm">{v.title}: </span>
                    <span className="text-gray-400 text-sm">{v.desc}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Stats */}
          <motion.div
            className="grid grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8 text-center hover:border-indigo-500/30 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.03 }}
              >
                <div className="text-4xl lg:text-5xl font-extrabold text-indigo-400 mb-2">{stat.value}</div>
                <div className="text-gray-400 text-sm font-medium">{stat.label}</div>
              </motion.div>
            ))}

            {/* Feature card */}
            <div className="col-span-2 bg-indigo-600/10 border border-indigo-500/20 rounded-2xl p-8">
              <div className="text-2xl mb-3">🏆</div>
              <h3 className="text-white font-bold text-lg mb-2">Recognized Excellence</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Consistently recognized by Gartner, Forrester, and ISG as a top technology services provider across multiple categories.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
