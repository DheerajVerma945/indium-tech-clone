'use client';
import { motion } from 'framer-motion';

const SERVICES = [
  {
    icon: '🤖',
    title: 'AI & Machine Learning',
    description: 'Build intelligent systems that learn, adapt, and automate complex business processes.',
    tags: ['NLP', 'Computer Vision', 'MLOps'],
  },
  {
    icon: '☁️',
    title: 'Cloud Engineering',
    description: 'Design scalable, resilient cloud architectures on AWS, Azure, or Google Cloud.',
    tags: ['AWS', 'Microservices', 'Kubernetes'],
  },
  {
    icon: '📊',
    title: 'Data Engineering',
    description: 'Transform raw data into actionable insights with robust pipelines and analytics.',
    tags: ['BigQuery', 'Spark', 'dbt'],
  },
  {
    icon: '🛡️',
    title: 'Quality Engineering',
    description: 'Ensure software reliability with comprehensive testing strategies and automation.',
    tags: ['Selenium', 'Cypress', 'Performance'],
  },
  {
    icon: '📱',
    title: 'Product Engineering',
    description: 'End-to-end product development from design to deployment and beyond.',
    tags: ['React', 'Node.js', 'Mobile'],
  },
  {
    icon: '🔄',
    title: 'DevOps & Platform',
    description: 'Accelerate delivery with modern DevOps practices, CI/CD, and platform engineering.',
    tags: ['GitHub Actions', 'Terraform', 'Docker'],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-gray-950 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Our Core Services
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We deliver end-to-end technology solutions that help enterprises innovate faster and grow smarter.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{ y: -4, scale: 1.01 }}
              className="group relative bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8 hover:bg-white/[0.06] hover:border-indigo-500/30 transition-all duration-300 cursor-pointer"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-indigo-600/0 group-hover:bg-indigo-600/5 transition-all duration-300 pointer-events-none" />
              
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">{service.description}</p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              {/* Arrow */}
              <div className="mt-5 flex items-center gap-1 text-indigo-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more <span>→</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
