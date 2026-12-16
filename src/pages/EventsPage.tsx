import { useEffect, useState } from "react";
import { getEvents } from "../services/api";

interface Event {
  id: string;
  image: string;
  title: string;
  description: string;
  category: string;
  city: string;
  date: string;
  price: number;
  availableSeats: number;
}

function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getEvents()
      .then((data) => setEvents(data))
      .catch(() => setError("Failed to load events"))
      .finally(() => setLoading(false));
  }, []);

  const categories = [...new Set(events.map((e) => e.category))];
  const cities = [...new Set(events.map((e) => e.city))];

  const filteredEvents = events.filter((event) => {
    return (
      event.title.toLowerCase().includes(search.toLowerCase()) &&
      (!category || event.category === category) &&
      (!city || event.city === city) &&
      (!fromDate || event.date >= fromDate) &&
      (!toDate || event.date <= toDate)
    );
  });

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setCity("");
    setFromDate("");
    setToDate("");
  };

  if (loading) {
    return <p className="p-8 text-center text-blue-600">Loading events...</p>;
  }

  if (error) {
    return <p className="p-8 text-center text-red-600">{error}</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 px-2 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-2 text-2xl font-bold text-gray-800">
          Explore Events
        </h1>

       <div className="mb-4 grid grid-cols-1 gap-4 rounded-xl bg-white p-3 shadow-md sm:grid-cols-2 lg:grid-cols-5">

  {/* Search - Top */}
  <input
    type="text"
    placeholder="Search events by title..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="col-span-full w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
  />

  {/* All Categories */}
  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    className="w-full rounded-lg border border-gray-300 px-2 py-2 text-sm"
  >
    <option value="">All Categories</option>
    {categories.map((item) => (
      <option key={item} value={item}>{item}</option>
    ))}
  </select>

  {/* All Cities */}
  <select
    value={city}
    onChange={(e) => setCity(e.target.value)}
    className="w-full rounded-lg border border-gray-300 px-2 py-2 text-sm"
  >
    <option value="">All Cities</option>
    {cities.map((item) => (
      <option key={item} value={item}>{item}</option>
    ))}
  </select>

  {/* From Date */}
  <div>
    <label className="mb-1 block text-sm font-medium text-gray-600">
      From Date
    </label>
    <input
      type="date"
      value={fromDate}
      onChange={(e) => setFromDate(e.target.value)}
      className="w-full rounded-lg border border-gray-300 px-2 py-2 text-sm"
    />
  </div>

  {/* To Date */}
  <div>
    <label className="mb-1 block text-sm font-medium text-gray-600">
      To Date
    </label>
    <input
      type="date"
      value={toDate}
      onChange={(e) => setToDate(e.target.value)}
      className="w-full rounded-lg border border-gray-300 px-2 py-2 text-sm"
    />
  </div>

  {/* Clear Filters */}
  <button
    onClick={clearFilters}
    className="rounded-lg bg-gray-800 px-3 py-2 text-sm font-semibold text-white hover:bg-gray-700"
  >
    Clear Filters
  </button>

</div>

        <h2 className="mb-4 text-xl font-semibold text-gray-800">
          Available Events ({filteredEvents.length})
        </h2>

        {filteredEvents.length === 0 ? (
          <p className="rounded-lg bg-white p-8 text-center text-gray-500 shadow">
            No events found.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
           {filteredEvents.map((event) => (
  <div
    key={event.id}
    className="overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
  >
    {/* Event Image */}
    <div className="h-48 w-full overflow-hidden bg-gray-200">
      <img
        src={event.image}
        alt={event.title}
        className="h-full w-full object-cover"
      />
    </div>

    {/* Event Details */}
    <div className="p-6">
      <h3 className="mb-3 text-xl font-bold text-blue-700">
        {event.title}
      </h3>

      <p className="mb-3 text-gray-600">
        {event.description}
      </p>

      <p className="text-sm text-gray-700">
        Category: {event.category}
      </p>

      <p className="text-sm text-gray-700">
        City: {event.city}
      </p>

      <p className="text-sm text-gray-700">
        Date: {event.date}
      </p>

      <p className="mt-3 font-semibold text-green-700">
        Price: LKR {event.price}
      </p>

      <p className="text-sm text-gray-600">
        Available Seats: {event.availableSeats}
      </p>
    </div>
  </div>
            
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default EventsPage;