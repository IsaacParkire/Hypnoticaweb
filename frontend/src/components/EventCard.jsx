const EventCard = ({ event }) => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition transform hover:scale-105 hover:shadow-blue-500/20">
      <img src={event.image} alt={event.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-white text-xl font-bold">{event.title}</h3>
        <p className="text-gray-300">{event.date} at {event.time}</p>
        <p className="text-gray-400 mt-2">{event.description}</p>
        <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition shadow-lg shadow-blue-500/50">
          Get Tickets
        </button>
      </div>
    </div>
  );
};

export default EventCard;