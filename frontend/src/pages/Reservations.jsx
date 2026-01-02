import { motion } from 'framer-motion';

const Reservations = () => {
  const services = [
    {
      icon: '👑',
      title: 'VIP Tables',
      description: 'Command the best seats in the house with panoramic views, dedicated servers, and priority entry. Experience the energy from the epicenter.',
      features: ['Prime Location', 'Dedicated Server', 'Priority Entry', 'Bottle Service Included'],
      price: 'Starting at $500',
      popular: true
    },
    {
      icon: '🍾',
      title: 'Bottle Service',
      description: 'Indulge in our curated selection of premium spirits. From champagne towers to rare whiskies, delivered straight to your table with flair.',
      features: ['Premium Selection', 'Mixologist Service', 'Custom Presentation', 'VIP Treatment'],
      price: 'Starting at $300',
      popular: false
    },
    {
      icon: '🎂',
      title: 'Birthday Packages',
      description: 'Make your celebration unforgettable. Custom packages include VIP seating, bottle service, and special surprises to turn heads.',
      features: ['VIP Seating', 'Bottle Service', 'Special Surprises', 'Photo Package'],
      price: 'Starting at $800',
      popular: false
    }
  ];

  const testimonials = [
    {
      name: 'Alex Chen',
      role: 'VIP Guest',
      content: 'The VIP experience at Hypnotica exceeded all expectations. Every detail was perfect.',
      rating: 5
    },
    {
      name: 'Sarah Williams',
      role: 'Birthday Celebration',
      content: 'My birthday party was absolutely magical. The team made it unforgettable.',
      rating: 5
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Regular VIP',
      content: 'Consistently exceptional service and atmosphere. Worth every penny.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-black text-white">
      {/* Ambient lighting */}
      <div className="absolute top-10 left-1/3 w-[500px] h-[500px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-1/3 w-[400px] h-[400px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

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
            Exclusive Access
          </p>

          <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tight">
            VIP Reservations
          </h1>

          <p className="max-w-3xl mx-auto text-white/60 text-xl leading-relaxed">
            Elevate your night to legendary status. Secure your exclusive access to the heart of the party at Club Hypnotica.
            Where every moment becomes extraordinary.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className={`relative p-8 rounded-3xl backdrop-blur-xl border transition-all duration-300 hover:scale-105 ${
                service.popular
                  ? 'bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border-cyan-400/30 shadow-2xl shadow-cyan-500/20'
                  : 'bg-gradient-to-br from-white/5 to-white/10 border-white/10 hover:border-cyan-400/30'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
            >
              {service.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-white/70 leading-relaxed">{service.description}</p>
              </div>

              <div className="space-y-3 mb-6">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center text-white/80">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3 flex-shrink-0"></div>
                    {feature}
                  </div>
                ))}
              </div>

              <div className="text-center mb-6">
                <p className="text-cyan-400 font-bold text-lg">{service.price}</p>
              </div>

              <motion.button
                className={`w-full py-4 rounded-xl font-bold tracking-wide transition-all duration-300 ${
                  service.popular
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 hover:scale-105'
                    : 'bg-white/10 text-white border border-white/20 hover:bg-white/20 hover:border-cyan-400/50'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Reserve Now
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* VIP Inquiry Form */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="max-w-4xl mx-auto p-12 rounded-3xl bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-xl border border-white/10 shadow-2xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">VIP Inquiry</h2>
              <p className="text-white/60 text-lg">
                Ready to create memories that last forever? Tell us your vision, and our team will make it happen.
              </p>
            </div>

            <form className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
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
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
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
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full p-4 bg-black/50 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <select className="w-full p-4 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-cyan-400 transition-colors">
                  <option value="" className="bg-gray-800">Select Service</option>
                  <option value="vip-table" className="bg-gray-800">VIP Table</option>
                  <option value="bottle-service" className="bg-gray-800">Bottle Service</option>
                  <option value="birthday-package" className="bg-gray-800">Birthday Package</option>
                  <option value="private-event" className="bg-gray-800">Private Event</option>
                  <option value="other" className="bg-gray-800">Other</option>
                </select>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <input
                  type="date"
                  className="w-full p-4 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <textarea
                  placeholder="Tell us about your special requests, group size, preferred time, or any other details..."
                  rows="6"
                  className="w-full p-4 bg-black/50 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                ></textarea>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold tracking-wide rounded-xl shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300"
                >
                  Submit VIP Inquiry
                </button>
              </motion.div>
            </form>
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-white mb-4">What Our VIPs Say</h2>
          <p className="text-white/60 mb-12 max-w-2xl mx-auto">
            Don't just take our word for it. Hear from those who've experienced the Hypnotica difference.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
                <p className="text-white/80 mb-4 italic">"{testimonial.content}"</p>
                <div>
                  <p className="text-white font-semibold">{testimonial.name}</p>
                  <p className="text-white/60 text-sm">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Reservations;