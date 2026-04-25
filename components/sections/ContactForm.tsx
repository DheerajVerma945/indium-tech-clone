'use client';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { submitContactForm, resetForm } from '@/store/formSlice';
import Button from '@/components/ui/Button';

interface FormFields {
  name: string;
  email: string;
  message: string;
}

export default function ContactForm() {
  const dispatch = useAppDispatch();
  const { status, error } = useAppSelector((state) => state.form);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormFields>({ mode: 'onBlur' });

  useEffect(() => {
    if (status === 'success') {
      reset();
      const timer = setTimeout(() => dispatch(resetForm()), 5000);
      return () => clearTimeout(timer);
    }
  }, [status, reset, dispatch]);

  const onSubmit = (data: FormFields) => {
    dispatch(submitContactForm(data));
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-gray-950 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />
        <div className="absolute right-0 top-1/2 w-[500px] h-[500px] rounded-full bg-indigo-900/15 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Contact Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
              Let&apos;s Build Something{' '}
              <span className="text-indigo-400">Great Together</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Ready to transform your business? Reach out to our team of experts and let&apos;s discuss your vision.
            </p>

            <div className="flex flex-col gap-5">
              {[
                { icon: '📍', label: 'Headquarters', value: 'Chennai, India & San Jose, USA' },
                { icon: '📧', label: 'Email', value: 'info@indiumsoftware.com' },
                { icon: '📞', label: 'Phone', value: '+1 (888) 462-4639' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-lg flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-0.5">{item.label}</div>
                    <div className="text-white text-sm font-medium">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-white text-xl font-bold mb-2">Message Sent!</h3>
                    <p className="text-gray-400">We&apos;ll get back to you within 24 hours.</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-5"
                  >
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
                      <input
                        {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Name must be at least 2 characters' } })}
                        className={`w-full px-4 py-3 rounded-xl bg-white/[0.05] border ${
                          errors.name ? 'border-red-500/60' : 'border-white/[0.1]'
                        } text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all text-sm`}
                        placeholder="John Smith"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-red-400 text-xs">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Email Address *</label>
                      <input
                        {...register('email', {
                          required: 'Email is required',
                          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
                        })}
                        type="email"
                        className={`w-full px-4 py-3 rounded-xl bg-white/[0.05] border ${
                          errors.email ? 'border-red-500/60' : 'border-white/[0.1]'
                        } text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all text-sm`}
                        placeholder="john@company.com"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-red-400 text-xs">{errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Message *</label>
                      <textarea
                        {...register('message', { required: 'Message is required', minLength: { value: 10, message: 'Message must be at least 10 characters' } })}
                        rows={5}
                        className={`w-full px-4 py-3 rounded-xl bg-white/[0.05] border ${
                          errors.message ? 'border-red-500/60' : 'border-white/[0.1]'
                        } text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all text-sm resize-none`}
                        placeholder="Tell us about your project..."
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-red-400 text-xs">{errors.message.message}</p>
                      )}
                    </div>

                    {status === 'error' && (
                      <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                        {error || 'Something went wrong. Please try again.'}
                      </div>
                    )}

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={status === 'loading'}
                      className="w-full justify-center"
                    >
                      {status === 'loading' ? (
                        <span className="flex items-center gap-2">
                          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending...
                        </span>
                      ) : 'Send Message'}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
