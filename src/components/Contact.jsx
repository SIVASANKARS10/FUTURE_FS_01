import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Encode the inputs to be URL safe
    const encodedName = encodeURIComponent(formData.name);
    const encodedEmail = encodeURIComponent(formData.email);
    const encodedMessage = encodeURIComponent(formData.message);

    // Build the email body
    const bodyText = `Name: ${encodedName}%0AEmail: ${encodedEmail}%0A%0AMessage:%0A${encodedMessage}`;

    // Open Gmail Compose Window in a new tab directly
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=sivasankar142810@gmail.com&su=Portfolio Contact from ${encodedName}&body=${bodyText}`;
    window.open(gmailUrl, '_blank');

    // Clear form after sending
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Dynamic Background Glow Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-96 bg-blue-600/20 blur-[120px] rounded-full poiner-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-medium text-sm mb-6 uppercase tracking-widest shadow-[0_0_20px_rgba(59,130,246,0.15)]">
            <FiSend size={16} />
            Let's get in touch
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-6 drop-shadow-lg">
            Contact Me
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Fill out the form below. When you click Send, it will instantly direct you to Gmail to deliver your message to me!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Contact Info Overview */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="group flex items-center gap-6 p-8 rounded-3xl bg-gray-900/40 border border-gray-800 backdrop-blur-sm transition-all hover:bg-gray-900/60 hover:border-blue-500/30">
              <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20 group-hover:scale-110 transition-transform">
                <FiMail size={28} />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm uppercase tracking-wider mb-2 font-medium">Direct Email</h4>
                <a href="mailto:sivasankar142810@gmail.com" className="text-2xl font-semibold text-white hover:text-blue-400 transition-colors">
                  sivasankar142810@gmail.com
                </a>
              </div>
            </div>

            <div className="group flex items-center gap-6 p-8 rounded-3xl bg-gray-900/40 border border-gray-800 backdrop-blur-sm transition-all hover:bg-gray-900/60 hover:border-blue-500/30">
              <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20 group-hover:scale-110 transition-transform">
                <FiPhone size={28} />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm uppercase tracking-wider mb-2 font-medium">Call Me</h4>
                <a href="tel:9345393446" className="text-2xl font-semibold text-white hover:text-blue-400 transition-colors">
                  9345393446
                </a>
              </div>
            </div>

            <div className="group flex items-center gap-6 p-8 rounded-3xl bg-gray-900/40 border border-gray-800 backdrop-blur-sm transition-all hover:bg-gray-900/60 hover:border-blue-500/30">
              <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20 group-hover:scale-110 transition-transform">
                <FiMapPin size={28} />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm uppercase tracking-wider mb-2 font-medium">Location</h4>
                <span className="text-2xl font-semibold text-white">
                  India
                </span>
              </div>
            </div>
          </motion.div>

          {/* Contact Form that redirects to Gmail */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="h-full bg-gray-900/60 rounded-3xl p-8 lg:p-10 border border-gray-700/50 backdrop-blur-xl shadow-2xl">
              <div className="mb-6">
                <label htmlFor="name" className="block text-gray-300 font-medium mb-3">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full bg-gray-950/50 border border-gray-700 text-white rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors shadow-inner"
                />
              </div>
              <div className="mb-6">
                <label htmlFor="email" className="block text-gray-300 font-medium mb-3">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="w-full bg-gray-950/50 border border-gray-700 text-white rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors shadow-inner"
                />
              </div>
              <div className="mb-8">
                <label htmlFor="message" className="block text-gray-300 font-medium mb-3">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Hello, I'd like to work with you on a project..."
                  className="w-full bg-gray-950/50 border border-gray-700 text-white rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none shadow-inner"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full text-lg font-bold py-4 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] flex items-center justify-center gap-3 group"
              >
                Send via Gmail <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
