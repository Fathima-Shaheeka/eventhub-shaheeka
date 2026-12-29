
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { EventItem } from "../data/events";

interface BookingCardProps {
  event: EventItem;
}

export default function BookingCard({ event }: BookingCardProps) {
  const navigate = useNavigate();
  const [selectedSeats, setSelectedSeats] = useState(1);

  const seatsLeft = event.seatsLeft;
  const maxSeats = Math.min(4, seatsLeft);

  return (
    <aside className="lg:col-span-1">
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm sticky top-6">

        <p className="text-2xl font-bold text-slate-900">
          {event.price === 0
            ? "Free"
            : `LKR ${event.price.toLocaleString()}`}
        </p>

        <div className="mt-3">
          <p className="text-xs text-slate-600 mb-1">
            {seatsLeft} seats left
          </p>

          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className="bg-teal-700 h-2 rounded-full"
              style={{
                width: `${Math.round((seatsLeft / 80) * 100)}%`,
              }}
            />
          </div>
        </div>

        <form
          className="mt-5 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            navigate("/booking-success");
          }}
        >
          <div>
            <label htmlFor="booking-name" className="block text-sm font-medium text-slate-700 mb-1">
              Full name
            </label>
            <input
              id="booking-name"
              type="text"
              placeholder="e.g. Nimal Perera"
              autoComplete="name"
              required
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="booking-email" className="block text-sm font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              id="booking-email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="booking-seats" className="block text-sm font-medium text-slate-700 mb-1">
              Seats
            </label>
            <select
              id="booking-seats"
              value={selectedSeats}
              onChange={(e) => setSelectedSeats(Number(e.target.value))}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
            >
              {Array.from(
                { length: maxSeats },
                (_, index) => index + 1
              ).map((count) => (
                <option key={count} value={count}>
                  {count} {count === 1 ? "seat" : "seats"}
                </option>
              ))}
            </select>

            <p className="text-xs text-slate-500 mt-1">
              Maximum {maxSeats} seats per booking
            </p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-200">
            <span className="text-sm text-slate-600">Total</span>
            <span className="font-bold text-slate-900">
              {event.price === 0
                ? "Free"
                : `LKR ${(event.price * selectedSeats).toLocaleString()}`}
            </span>
          </div>

          {seatsLeft === 0 ? (
            <span className="block text-center bg-slate-900 text-white px-4 py-2 rounded-lg">
              Sold out
            </span>
          ) : (
            <button
              type="submit"
              className="w-full bg-teal-700 hover:bg-teal-800 text-white font-semibold px-4 py-3 rounded-lg"
            >
              Book seat
            </button>
          )}
        </form>

        <p className="text-xs text-slate-500 text-center mt-3">
          Pay at the venue. You can cancel from My bookings.
        </p>
      </div>
    </aside>
  );
}
