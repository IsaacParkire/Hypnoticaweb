import { motion } from 'framer-motion';
import { useState } from 'react';
import { events } from '../data/events';

const EventsPage = () => {
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', name: 'All Events', count: events.length },
    { id: 'party', name: 'Parties', count: events.filter(e => e.category === 'party').length },
    { id: 'dj', name: 'DJ Nights', count: events.filter(e => e.category === 'dj').length },
  ];

  const filteredEvents = filter === 'all' ? events : events.filter(e => e.category === filter);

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
            Exclusive Lineup
          </p>

          <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tight">
            Events
          </h1>

          <p className="max-w-3xl mx-auto text-white/60 text-xl leading-relaxed">
            Discover our curated selection of extraordinary experiences. From intimate gatherings
            to legendary celebrations, each event is crafted to transcend the ordinary.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-8 py-4 rounded-full font-semibold transition-all duration-300 ${
                filter === category.id
                  ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/50'
                  : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white border border-white/20'
              }`}
            >
              {category.name}
              <span className="ml-2 px-2 py-1 bg-black/30 rounded-full text-xs">
                {category.count}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Events Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
          layout
        >
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-xl border border-white/10 hover:border-cyan-400/30 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
            >
              {/* Event Image */}
              <div className="relative overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-black/70 backdrop-blur-sm text-cyan-400 text-sm font-semibold uppercase tracking-wider rounded-full border border-cyan-400/30">
                  {event.category}
                </div>

                {/* Date Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-cyan-500 text-black text-sm font-bold rounded-full">
                  {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </div>
              </div>

              {/* Event Details */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {event.title}
                </h3>

                <div className="flex items-center space-x-4 text-white/70 mb-4">
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm">{event.time}</span>
                  </div>
                </div>

                <p className="text-white/60 leading-relaxed mb-6">
                  {event.description}
                </p>

                <button className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300">
                  Reserve Spot
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredEvents.length === 0 && (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-6xl mb-6">🎭</div>
            <h3 className="text-2xl font-bold text-white mb-4">No Events Found</h3>
            <p className="text-white/60 mb-8">Check back soon for upcoming exclusive events.</p>
            <button
              onClick={() => setFilter('all')}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
            >
              View All Events
            </button>
          </motion.div>
        )}

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-white/60 text-lg mb-8">
            Want to host your own exclusive event?
          </p>
          <button className="px-10 py-4 bg-gradient-to-r from-gray-800 to-gray-900 text-white font-bold tracking-wide rounded-2xl shadow-2xl hover:shadow-cyan-500/30 hover:scale-105 transition-all duration-300 border border-white/10 hover:border-cyan-400/50">
            Contact Event Team
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default EventsPage;