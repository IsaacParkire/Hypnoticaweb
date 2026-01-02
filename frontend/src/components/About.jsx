import { motion } from 'framer-motion';

const About = () => {
  const stats = [
    { number: "500+", label: "Members" },
    { number: "50+", label: "Events/Year" },
    { number: "10+", label: "Years Experience" },
    { number: "24/7", label: "Premium Service" },
  ];

  const features = [
    {
      icon: "🎵",
      title: "World-Class DJs",
      description: "International artists and local talent creating unforgettable soundscapes"
    },
    {
      icon: "✨",
      title: "Premium Atmosphere",
      description: "State-of-the-art lighting, sound systems, and luxurious interiors"
    },
    {
      icon: "👑",
      title: "VIP Experience",
      description: "Exclusive bottle service, private tables, and personalized concierge"
    },
    {
      icon: "🌟",
      title: "Elite Networking",
      description: "Connect with like-minded individuals in an exclusive environment"
    }
  ];

  return (
    <section
      id="about"
      className="relative py-32 bg-gradient-to-b from-black via-gray-950 to-black overflow-hidden"
    >
      {/* Ambient lighting effects */}
      <div className="absolute top-20 left-1/4 w-[400px] h-[400px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-[300px] h-[300px] bg-blue-500/10 blur-[80px] rounded-full pointer-events-none" />

      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.1)_1px,transparent_0)] bg-[length:30px_30px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Main Content */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-6 font-medium">
            The Experience
          </p>

          <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">
            About Club Hypnotica
          </h2>

          <div className="max-w-4xl mx-auto">
            <p className="text-white/70 text-xl leading-relaxed mb-8">
              Welcome to Club Hypnotica, where sophistication meets celebration. Our exclusive venue
              represents the pinnacle of nightlife luxury, offering an unparalleled experience that
              transcends the ordinary.
            </p>

            <p className="text-white/60 text-lg leading-relaxed">
              Established with a vision to create the ultimate destination for discerning individuals,
              we combine world-class entertainment, premium service, and an atmosphere of refined elegance.
              Every detail is meticulously crafted to ensure an unforgettable journey into the extraordinary.
            </p>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10"
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">
                {stat.number}
              </div>
              <div className="text-white/70 text-sm uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="group p-8 rounded-3xl bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-xl border border-white/10 hover:border-cyan-400/30 transition-all duration-300"
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">
                {feature.title}
              </h3>
              <p className="text-white/60 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-white/60 text-lg mb-8">
            Ready to experience the extraordinary?
          </p>
          <button className="px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold tracking-wide rounded-xl shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300 border border-cyan-400/30">
            Join the Elite
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default About;