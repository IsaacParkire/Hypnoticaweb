import { motion } from 'framer-motion';

const Contact = () => {
  const contactInfo = [
    {
      icon: '📍',
      title: 'Location',
      details: ['123 Party Street', 'Night City, NC 12345', 'United States'],
      link: null
    },
    {
      icon: '🕒',
      title: 'Hours',
      details: ['Thursday - Saturday: 10 PM - 4 AM', 'VIP Reservations: 24/7', 'Events: Varies'],
      link: null
    },
    {
      icon: '📞',
      title: 'Phone',
      details: ['(123) 456-7890'],
      link: 'tel:+1234567890'
    },
    {
      icon: '✉️',
      title: 'Email',
      details: ['info@clubhypnotica.com'],
      link: 'mailto:info@clubhypnotica.com'
    }
  ];

  const socialLinks = [
    {
      name: 'Instagram',
      url: '#',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C8.396 0 7.996.014 6.79.067 5.59.12 4.694.265 3.923.52 3.152.775 2.473 1.135 1.82 1.788 1.167 2.441.807 3.12.552 3.891.297 4.662.152 5.558.099 6.758.046 7.958.032 8.358.032 12.017.032c3.659 0 4.059.014 5.265.067 1.2.053 2.096.198 2.867.453.771.255 1.45.615 2.103 1.268.653.653 1.013 1.332 1.268 2.103.255.771.4 1.667.453 2.867.053 1.2.067 1.6.067 5.259 0 3.659-.014 4.059-.067 5.265-.053 1.2-.198 2.096-.453 2.867-.255.771-.615 1.45-1.268 2.103-.653.653-1.332 1.013-2.103 1.268-.771.255-1.667.4-2.867.453-1.2.053-1.6.067-5.259.067-3.659 0-4.059-.014-5.265-.067-1.2-.053-2.096-.198-2.867-.453-.771-.255-1.45-.615-2.103-1.268-.653-.653-1.013-1.332-1.268-2.103-.255-.771-.4-1.667-.453-2.867-.053-1.2-.067-1.6-.067-5.259 0-3.659.014-4.059.067-5.265.053-1.2.198-2.096.453-2.867.255-.771.615-1.45 1.268-2.103.653-.653 1.332-1.013 2.103-1.268.771-.255 1.667-.4 2.867-.453 1.2-.053 1.6-.067 5.259-.067zM12.017 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
      color: 'hover:text-pink-400'
    },
    {
      name: 'Facebook',
      url: '#',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
      color: 'hover:text-blue-400'
    },
    {
      name: 'Twitter',
      url: '#',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
      ),
      color: 'hover:text-blue-300'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-black text-white">
      {/* Ambient lighting */}
      <div className="absolute top-20 left-1/4 w-[400px] h-[400px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-[300px] h-[300px] bg-blue-500/10 blur-[80px] rounded-full pointer-events-none" />

      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.1)_1px,transparent_0)] bg-[length:30px_30px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-32">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-6 font-medium">
            Get In Touch
          </p>

          <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tight">
            Contact
          </h1>

          <p className="max-w-3xl mx-auto text-white/60 text-xl leading-relaxed">
            Ready to experience the extraordinary? Our concierge team is here to make your
            visit unforgettable. From VIP arrangements to special requests, we're just a
            message away.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-8">Connect With Us</h2>

            <div className="space-y-8">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  className="flex items-start space-x-6 p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 hover:border-cyan-400/30 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <div className="text-4xl flex-shrink-0">{info.icon}</div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{info.title}</h3>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-white/70 leading-relaxed">
                        {info.link ? (
                          <a href={info.link} className="hover:text-cyan-400 transition-colors">
                            {detail}
                          </a>
                        ) : (
                          detail
                        )}
                      </p>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <motion.div
              className="mt-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-semibold text-white mb-6">Follow Our Journey</h3>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    className={`p-4 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white/70 transition-all duration-300 hover:bg-white/10 ${social.color}`}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    aria-label={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="p-8 rounded-3xl bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-xl border border-white/10 shadow-2xl">
              <h2 className="text-3xl font-bold text-white mb-8">Send a Message</h2>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full p-4 bg-black/50 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="w-full p-4 bg-black/50 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <input
                    type="text"
                    placeholder="Subject"
                    className="w-full p-4 bg-black/50 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <textarea
                    placeholder="Tell us about your inquiry..."
                    rows="6"
                    className="w-full p-4 bg-black/50 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                  ></textarea>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold tracking-wide rounded-xl shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300"
                  >
                    Send Message
                  </button>
                </motion.div>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-white mb-8">Find Us</h2>
          <div className="max-w-4xl mx-auto h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10">
            {/* Placeholder for map */}
            <div className="w-full h-full flex items-center justify-center text-white/50">
              <div className="text-center">
                <div className="text-6xl mb-4">📍</div>
                <p>Interactive Map Coming Soon</p>
                <p className="text-sm mt-2">123 Party Street, Night City, NC 12345</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;