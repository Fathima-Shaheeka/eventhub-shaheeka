import { useEffect, useState } from "react";
import { getEvents } from "../services/api";

interface Event {
  id: string;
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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadEvents() {
      try {
        setLoading(true);
        setError("");

        await new Promise((resolve) =>
          setTimeout(resolve, 3000)
        );

        const data = await getEvents();
        setEvents(data);
      } catch (err) {
        setError("Failed to load events. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
  }, []);

  // Loading State
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <h2 className="text-2xl font-bold text-blue-600">
          Loading events...
        </h2>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <h2 className="text-xl font-semibold text-red-600">
          {error}
        </h2>
      </div>
    );
  }

  // Empty State
  if (events.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <h2 className="text-xl font-semibold text-gray-500">
          No events available.
        </h2>
      </div>
    );
  }

  // Display Events
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-8 text-center text-3xl font-bold text-blue-700">
          Upcoming Events
        </h1>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {events.map((event) => (
            <div
              key={event.id}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <h2 className="mb-3 text-xl font-bold text-blue-700">
                {event.title}
              </h2>

              <p className="mb-3 text-gray-600">
                {event.description}
              </p>

              <p className="mb-2 text-sm text-gray-700">
                Category: {event.category}
              </p>

              <p className="mb-2 text-sm text-gray-700">
                City: {event.city}
              </p>

              <p className="mb-2 text-sm text-gray-700">
                Date: {event.date}
              </p>

              <p className="mb-2 font-semibold text-green-700">
                Price: LKR {event.price}
              </p>

              <p className="text-sm font-medium text-gray-700">
                Available Seats: {event.availableSeats}
              </p>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}

export default EventsPage;