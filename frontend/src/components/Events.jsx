import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { events } from '../data/events';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const Events = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % events.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const nextEvent = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % events.length);
  };

  const prevEvent = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + events.length) % events.length);
  };

  const currentEvent = events[currentIndex];

  return (
    <section
      id="events"
      className="relative py-32 bg-gradient-to-b from-gray-950 via-black to-gray-950 overflow-hidden"
    >
      {/* Elite ambient lighting */}
      <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] bg-gradient-to-r from-blue-600/20 to-purple-600/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-40 right-1/4 w-[500px] h-[500px] bg-gradient-to-l from-cyan-500/15 to-blue-500/15 blur-[120px] rounded-full pointer-events-none" />

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[length:20px_20px]" />
      </div>

      <motion.div
        className="relative max-w-7xl mx-auto px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={containerVariants}
      >
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-6 font-medium">
            Exclusive Experiences
          </p>

          <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">
            Elite Events
          </h2>

          <p className="max-w-3xl mx-auto text-white/60 text-xl leading-relaxed">
            Curated experiences for the discerning. Where sophistication meets celebration.
            Reserve your place among the elite.
          </p>
        </motion.div>

        {/* Event Carousel */}
        <div className="relative">
          <motion.div
            key={currentEvent.id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="relative"
          >
            <div className="max-w-5xl mx-auto">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-xl border border-white/10 shadow-2xl">
                <div className="grid md:grid-cols-2 gap-0 min-h-[500px]">
                  {/* Event Image */}
                  <div className="relative overflow-hidden rounded-l-3xl md:rounded-l-3xl md:rounded-r-none">
                    <img
                      src={currentEvent.image}
                      alt={currentEvent.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-6 left-6">
                      <span className="px-4 py-2 bg-black/70 backdrop-blur-sm text-cyan-400 text-sm font-semibold uppercase tracking-wider rounded-full border border-cyan-400/30">
                        {currentEvent.category}
                      </span>
                    </div>
                  </div>

                  {/* Event Details */}
                  <div className="p-12 flex flex-col justify-center">
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                          {currentEvent.title}
                        </h3>
                        <div className="flex items-center space-x-6 text-white/80 mb-6">
                          <div className="flex items-center space-x-2">
                            <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span className="font-medium">{currentEvent.date}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="font-medium">{currentEvent.time}</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-white/70 text-lg leading-relaxed">
                        {currentEvent.description}
                      </p>

                      <div className="pt-6">
                        <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold tracking-wide rounded-xl shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300 border border-cyan-400/30">
                          Reserve Your Spot
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex justify-center items-center space-x-8 mt-12">
            {/* Previous Button */}
            <motion.button
              onClick={prevEvent}
              className="group relative p-4 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-6 h-6 text-white group-hover:text-cyan-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>

            {/* Indicators */}
            <div className="flex space-x-3">
              {events.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-cyan-400 shadow-lg shadow-cyan-400/50'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>

            {/* Next Button */}
            <motion.button
              onClick={nextEvent}
              className="group relative p-4 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-6 h-6 text-white group-hover:text-cyan-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-20 flex justify-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <button className="px-12 py-5 bg-gradient-to-r from-gray-800 to-gray-900 text-white font-bold tracking-wide rounded-2xl shadow-2xl hover:shadow-cyan-500/30 hover:scale-105 transition-all duration-300 border border-white/10 hover:border-cyan-400/50">
            Explore All Events
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Events;
