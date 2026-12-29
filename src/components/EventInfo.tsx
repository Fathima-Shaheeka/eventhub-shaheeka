
import type { EventItem } from "../data/events";

interface EventInfoProps {
  event: EventItem;
}

export default function EventInfo({ event }: EventInfoProps) {
  return (
    <div className="lg:col-span-2">
      <h1 className="text-4xl font-extrabold text-slate-900 mt-3">
        {event.title}
      </h1>

      <div className="mt-6 space-y-5">
        <p className="font-semibold text-slate-900">
          FRI, 12 DEC · 6:00 PM
        </p>

        <p className="font-semibold text-slate-900">
          Trace Expert City, Colombo
        </p>

        <p className="font-semibold text-slate-900">
          Hosted by React Sri Lanka
        </p>
      </div>
    </div>
  );
}
