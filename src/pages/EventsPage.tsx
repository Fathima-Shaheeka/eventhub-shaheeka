import { useState } from "react";
import { events } from "../data/events";
import EventCard from "../components/EventCard";
import FilterBar from "../components/FilterBar";
import Pagination from "../components/Pagination";

export default function EventsPage() {
  const [search, setSearch] = useState<string>("");
  const filtered = events.filter((e) =>
    e.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-slate-900">All events</h1>
      <p className="text-slate-600 mt-1">
        Workshops, concerts and meetups happening across Sri Lanka.
      </p>

      <div className="mt-6"><FilterBar search={search} setSearch={setSearch} /></div>

      <div className="flex items-center justify-between mt-6 mb-4">
        <p className="text-sm font-semibold text-slate-700">
          {filtered.length} events found
        </p>
        <select className="border border-slate-200 rounded px-3 py-2 text-sm">
          <option>Date: soonest</option>
          <option>Price: low to high</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((e) => <EventCard key={e.id} event={e} />)}
      </div>

      <Pagination />
    </div>
  );
}