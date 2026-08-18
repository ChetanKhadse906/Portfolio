import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';

export default function Contact() {
  const form = useRef();
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.user_name.trim()) newErrors.user_name = 'Name is required';
    if (!formData.user_email.trim()) {
      newErrors.user_email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.user_email)) {
      newErrors.user_email = 'Invalid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSending(true);
    setSubmitStatus(null);

    // Get credentials from environment variables or use fallback placeholders
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_placeholder';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_placeholder';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'public_key_placeholder';

    if (
      serviceId === 'service_placeholder' ||
      templateId === 'template_placeholder' ||
      publicKey === 'public_key_placeholder'
    ) {
      // Simulate API send for testing if not configured
      setTimeout(() => {
        setIsSending(false);
        setSubmitStatus('success');
        setFormData({ user_name: '', user_email: '', subject: '', message: '' });
        // Auto reset status
        setTimeout(() => setSubmitStatus(null), 5000);
      }, 1500);
      return;
    }

    emailjs
      .sendForm(serviceId, templateId, form.current, publicKey)
      .then(
        (result) => {
          setIsSending(false);
          setSubmitStatus('success');
          setFormData({ user_name: '', user_email: '', subject: '', message: '' });
          setTimeout(() => setSubmitStatus(null), 5000);
        },
        (error) => {
          setIsSending(false);
          setSubmitStatus('error');
          console.error('EmailJS Error:', error);
          setTimeout(() => setSubmitStatus(null), 5000);
        }
      );
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-darkBg">
      {/* Decorative Blobs */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-primary-blue/5 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-primary-purple/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-extrabold mb-4"
          >
            Get In <span className="text-gradient-blue-purple">Touch</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-1 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Details Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-slate-100 mb-4">
                Let's discuss a project or opportunity!
              </h3>
              <p className="text-slate-400 leading-relaxed">
                Whether you have a query, feel free to write me a message.
              </p>
            </div>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/40 border border-white/5 hover:border-accent-blue/20 transition-all duration-300">
                <div className="p-3.5 bg-accent-blue/10 rounded-xl border border-accent-blue/20 text-accent-blue text-xl">
                  <FaEnvelope />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
                    Email
                  </h4>
                  <a
                    href="mailto:chetankhadse@example.com"
                    className="text-base font-bold text-slate-200 hover:text-accent-blue transition-colors clickable"
                  >
                    chetankhadse906@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/40 border border-white/5 hover:border-accent-purple/20 transition-all duration-300">
                <div className="p-3.5 bg-accent-purple/10 rounded-xl border border-accent-purple/20 text-accent-purple text-xl">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
                    Location
                  </h4>
                  <p className="text-base font-bold text-slate-200">
                    Nagpur, Maharashtra, India
                  </p>
                </div>
              </div>
            </div>

            <div className="text-xs text-slate-500 border-t border-white/5 pt-6">
              * Active response within 24 working hours guaranteed.
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/5 shadow-2xl relative">
              <form ref={form} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="relative">
                    <label htmlFor="user_name" className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="user_name"
                      name="user_name"
                      value={formData.user_name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={`w-full bg-slate-900/50 border rounded-xl py-3 px-4 text-slate-200 placeholder-slate-600 focus:outline-none glow-focus transition-all ${
                        errors.user_name ? 'border-red-500/50' : 'border-white/10'
                      }`}
                    />
                    {errors.user_name && (
                      <span className="text-xs text-red-500 mt-1 block">{errors.user_name}</span>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="relative">
                    <label htmlFor="user_email" className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="user_email"
                      name="user_email"
                      value={formData.user_email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className={`w-full bg-slate-900/50 border rounded-xl py-3 px-4 text-slate-200 placeholder-slate-600 focus:outline-none glow-focus transition-all ${
                        errors.user_email ? 'border-red-500/50' : 'border-white/10'
                      }`}
                    />
                    {errors.user_email && (
                      <span className="text-xs text-red-500 mt-1 block">{errors.user_email}</span>
                    )}
                  </div>
                </div>

                {/* Subject field */}
                <div className="relative">
                  <label htmlFor="subject" className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Job Opportunity"
                    className={`w-full bg-slate-900/50 border rounded-xl py-3 px-4 text-slate-200 placeholder-slate-600 focus:outline-none glow-focus transition-all ${
                      errors.subject ? 'border-red-500/50' : 'border-white/10'
                    }`}
                  />
                  {errors.subject && (
                    <span className="text-xs text-red-500 mt-1 block">{errors.subject}</span>
                  )}
                </div>

                {/* Message field */}
                <div className="relative">
                  <label htmlFor="message" className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your project, schedule, or request..."
                    className={`w-full bg-slate-900/50 border rounded-xl py-3 px-4 text-slate-200 placeholder-slate-600 focus:outline-none glow-focus transition-all resize-none ${
                      errors.message ? 'border-red-500/50' : 'border-white/10'
                    }`}
                  />
                  {errors.message && (
                    <span className="text-xs text-red-500 mt-1 block">{errors.message}</span>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-primary-blue to-primary-purple text-white font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary-blue/20 transition-all duration-200 clickable disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {isSending ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="text-sm group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      Send Message
                    </>
                  )}
                </button>
              </form>

              {/* Status alerts */}
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl text-sm font-semibold flex items-center gap-2"
                >
                  <span>✓</span>
                  <span>Message sent successfully! Thank you.</span>
                </motion.div>
              )}
              
              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm font-semibold flex items-center gap-2"
                >
                  <span>✗</span>
                  <span>Failed to send. Please check your credentials or network.</span>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
