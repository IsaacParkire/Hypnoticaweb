import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Club Hypnotica",
      subtitle: "Where the party never ends",
      description: "Experience the ultimate nightlife destination where every night becomes legendary",
      cta: "Enter the Experience",
      ctaLink: "#events",
      gradient: "from-cyan-400 via-blue-500 to-purple-600",
      accentColor: "cyan",
      icon: "✨",
      backgroundImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      stats: { guests: "500+", events: "50+", rating: "4.9" }
    },
    {
      id: 2,
      title: "Tonight's Line-Up",
      subtitle: "DJ Eclipse & The Neon Collective",
      description: "10 PM - 4 AM | Premium House & Tech | World-class sound system",
      cta: "Secure Your Spot",
      ctaLink: "#events",
      gradient: "from-purple-500 via-pink-500 to-red-500",
      accentColor: "purple",
      icon: "🎵",
      backgroundImage: "https://images.unsplash.com/photo-1545128485-c400e7702796?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      stats: { capacity: "1000", sound: "Premium", vibe: "Electric" }
    },
    {
      id: 3,
      title: "VIP Experience",
      subtitle: "Exclusive Bottle Packages & Premium Service",
      description: "Reserved seating | Personal concierge | Premium drinks | Unforgettable moments",
      cta: "Book VIP Now",
      ctaLink: "#reservations",
      gradient: "from-amber-400 via-orange-500 to-red-500",
      accentColor: "amber",
      icon: "👑",
      backgroundImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      stats: { service: "24/7", packages: "Custom", experience: "Elite" }
    },
    {
      id: 4,
      title: "Gourmet Experience",
      subtitle: "Artisanal Bites & Cocktail Pairings",
      description: "Chef's special selection | Premium ingredients | Perfect pairings",
      cta: "Explore Menu",
      ctaLink: "#events",
      gradient: "from-rose-400 via-pink-500 to-purple-500",
      accentColor: "rose",
      icon: "🍾",
      backgroundImage: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      stats: { chef: "Award-winning", pairings: "Expert", quality: "Premium" }
    },
    {
      id: 5,
      title: "Special Offers",
      subtitle: "Happy Hour 5-8 PM | Ladies' Night Thursday",
      description: "50% off select drinks | Free entry before 11 PM | Exclusive member deals",
      cta: "Claim Your Deal",
      ctaLink: "#events",
      gradient: "from-emerald-400 via-teal-500 to-cyan-500",
      accentColor: "emerald",
      icon: "💎",
      backgroundImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      stats: { savings: "Up to 50%", nights: "Weekly", members: "VIP" }
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const currentSlide = slides[activeSlide];

  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      {/* Dynamic background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`bg-${activeSlide}`}
          className="absolute inset-0 z-0"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          style={{
            backgroundImage: `url(${currentSlide.backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </AnimatePresence>

      {/* Enhanced overlay with multiple gradients */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-black/60 via-black/80 to-black/95" />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-black/90 via-transparent to-black/30" />

      {/* Ambient lighting effects */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 blur-[100px] rounded-full"
        style={{
          background: currentSlide.accentColor === 'cyan' ? 'rgba(34, 211, 238, 0.1)' :
                     currentSlide.accentColor === 'purple' ? 'rgba(147, 51, 234, 0.1)' :
                     currentSlide.accentColor === 'amber' ? 'rgba(245, 158, 11, 0.1)' :
                     currentSlide.accentColor === 'rose' ? 'rgba(244, 63, 94, 0.1)' :
                     currentSlide.accentColor === 'emerald' ? 'rgba(16, 185, 129, 0.1)' :
                     'rgba(34, 211, 238, 0.1)'
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.3, 0.1]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 blur-[80px] rounded-full"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.1, 0.2]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.02]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.1)_1px,transparent_0)] bg-[length:40px_40px]" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 h-full w-full flex items-center justify-center px-6 pt-20">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${activeSlide}`}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-center lg:text-left"
              >
                {/* Icon */}
                <motion.div
                  className="text-6xl mb-6 inline-block"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
                >
                  {currentSlide.icon}
                </motion.div>

                {/* Title */}
                <motion.h1
                  className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6 text-white leading-none"
                  style={{
                    textShadow: "0 0 40px rgba(255,255,255,0.3), 0 0 80px rgba(0,200,255,0.2)",
                  }}
                >
                  {currentSlide.title}
                </motion.h1>

                {/* Subtitle */}
                <motion.h2
                  className={`text-2xl sm:text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r ${currentSlide.gradient} bg-clip-text text-transparent`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  {currentSlide.subtitle}
                </motion.h2>

                {/* Elegant divider */}
                <motion.div
                  className={`mx-auto lg:mx-0 mb-8 h-[2px] w-32 bg-gradient-to-r ${currentSlide.gradient} rounded-full`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                />

                {/* Description */}
                <motion.p
                  className="text-lg sm:text-xl text-white/80 mb-8 leading-relaxed max-w-2xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                >
                  {currentSlide.description}
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                  className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.6 }}
                >
                  <motion.a
                    href={currentSlide.ctaLink}
                    className={`inline-flex items-center px-8 py-4 text-lg font-bold tracking-wide rounded-xl bg-gradient-to-r ${currentSlide.gradient} text-white shadow-2xl relative overflow-hidden group`}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: `0 0 60px rgba(0,200,255,0.6)`,
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="relative z-10 mr-2">{currentSlide.cta}</span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6 }}
                    />
                    <motion.span
                      className="ml-2"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </motion.a>

                  <motion.a
                    href="#about"
                    className="inline-flex items-center px-8 py-4 text-lg font-semibold tracking-wide rounded-xl border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-300 backdrop-blur-sm"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Learn More
                  </motion.a>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Right Content - Stats/Features */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`stats-${activeSlide}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="hidden lg:block"
              >
                <div className="grid grid-cols-1 gap-6">
                  {Object.entries(currentSlide.stats).map(([key, value], index) => (
                    <motion.div
                      key={key}
                      className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl border border-white/10 hover:border-cyan-400/30 transition-all duration-300"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 * index, duration: 0.6 }}
                      whileHover={{ scale: 1.02, y: -2 }}
                    >
                      <div className="text-3xl font-bold text-white mb-2 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                      <div className={`text-2xl font-semibold bg-gradient-to-r ${currentSlide.gradient} bg-clip-text text-transparent`}>
                        {value}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Enhanced Slide Indicators */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex gap-4">
        {slides.map((slide, index) => (
          <motion.button
            key={index}
            onClick={() => setActiveSlide(index)}
            className={`relative h-3 rounded-full transition-all duration-300 ${
              index === activeSlide
                ? "bg-cyan-400 w-12"
                : "bg-white/40 w-3 hover:bg-white/60"
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            {index === activeSlide && (
              <motion.div
                className="absolute inset-0 bg-cyan-400 rounded-full"
                layoutId="activeIndicator"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center text-cyan-400">
          <div className="text-sm tracking-[0.2em] font-medium mb-2">SCROLL TO EXPLORE</div>
          <motion.div
            className="w-6 h-10 border-2 border-cyan-400/50 rounded-full flex justify-center"
            animate={{ borderColor: ["rgba(34,211,238,0.3)", "rgba(34,211,238,0.8)", "rgba(34,211,238,0.3)"] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1 h-3 bg-cyan-400 rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Floating accent elements */}
      <motion.div
        className="absolute top-20 right-10 w-32 h-32 border border-cyan-400/20 rounded-full z-0"
        animate={{ rotate: 360, scale: [1, 1.1, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-32 left-10 w-24 h-24 border border-purple-400/20 rounded-full z-0"
        animate={{ rotate: -360, scale: [1.1, 1, 1.1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute top-1/2 right-20 w-16 h-16 border border-blue-400/20 rounded-full z-0"
        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />
    </section>
  );
};

export default Hero;
