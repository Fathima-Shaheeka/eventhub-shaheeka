
import { Link } from "react-router-dom";
import type { EventItem } from "../data/events";
import FavouriteButton from "./FavouriteButton";

export default function EventCard({ event }: { event: EventItem }) {
  const soldOut = event.seatsLeft === 0;
  const almostGone =
    event.seatsLeft > 0 && event.seatsLeft <= 10;

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col hover:shadow-lg transition">

      {/* Event Banner */}
      <div
        className={`${event.bg} h-32 flex items-center justify-center relative`}
      >
        <Link
          to={`/event-detail?id=${event.id}`}
          className="absolute inset-0"
        >
          <span className="absolute top-3 left-3 bg-white/70 text-xs font-semibold px-2 py-0.5 rounded">
            {event.category}
          </span>
        </Link>

        {/* Favourite Button */}
        <div className="absolute top-3 right-3 z-10 bg-white rounded-full shadow">
          <FavouriteButton eventId={String(event.id)} />
        </div>
      </div>

      {/* Event Details */}
      <Link
        to={`/event-detail?id=${event.id}`}
        className="p-4 flex-1 flex flex-col"
      >
        <p className="text-xs font-bold tracking-wide text-slate-500">
          {event.date}
        </p>

        <h3 className="font-semibold text-slate-900 mt-1">
          {event.title}
        </h3>

        <p className="text-sm text-slate-500">
          {event.venue}
        </p>

        {/* Price and Seats */}
        <div className="mt-auto pt-3 flex items-center justify-between text-sm">
          <span className="font-semibold text-slate-900">
            {event.price === 0
              ? "Free"
              : `LKR ${event.price.toLocaleString()}`}
          </span>

          {soldOut ? (
            <span className="bg-slate-900 text-white text-xs px-2 py-1 rounded">
              Sold out
            </span>
          ) : almostGone ? (
            <span className="bg-warning-100 text-accent-600 text-xs px-2 py-1 rounded font-medium">
              Only {event.seatsLeft} seats left
            </span>
          ) : (
            <span className="text-slate-500">
              {event.seatsLeft} seats left
            </span>
          )}
        </div>
      </Link>
    </div>
  );
}
