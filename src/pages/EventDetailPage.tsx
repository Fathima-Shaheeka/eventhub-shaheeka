
import { useSearchParams, Link } from "react-router-dom";
import { events } from "../data/events";

import EventInfo from "../components/EventInfo";
import BookingCard from "../components/BookingCard";
import EventFooter from "../components/Footer";

export default function EventDetailPage() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");

  const event = events.find((e) => e.id === id);

  if (!event) {
    return <p className="p-10">Event not found.</p>;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-6xl mx-auto px-6 py-8">

        {/* Breadcrumb */}
        <p className="text-sm text-slate-500 mb-4">
          <Link
            to="/events"
            className="text-teal-700 hover:underline"
          >
            Events
          </Link>
          {" / "}
          {event.title}
        </p>

        {/* Hero Banner */}
        <div className={`${event.bg} rounded-2xl h-44 mb-8`} />

        {/* Event Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <EventInfo event={event} />
          <BookingCard event={event} />
        </div>
      </main>

      <EventFooter />
    </div>
  );
}





