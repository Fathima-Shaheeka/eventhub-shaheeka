import { Link } from "react-router-dom";
import Button from "../components/Button";

interface RowProps {
  label: string;
  value: string;
  bold?: boolean;
}

function Row({ label, value, bold = false }: RowProps) {
  return (
    <div className="flex justify-between">
      <span className="text-slate-500">{label}</span>
      <span className={bold ? "font-bold text-slate-900" : "text-slate-800"}>{value}</span>
    </div>
  );
}

export default function BookingSuccessPage() {
  return (
    <div className="max-w-xl mx-auto px-6 py-16 text-center">
      <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mx-auto text-2xl text-success-700">
        ✓
      </div>
      <h1 className="text-2xl font-bold text-slate-900 mt-4">You're booked!</h1>
      <p className="text-slate-600 mt-2">
        We sent the details to fathisha@gmail.com. Show your booking code at the door.
      </p>

      <div className="bg-white border border-slate-200 rounded-xl mt-8 p-6 text-left text-sm space-y-3">
        <Row label="Booking code" value="EH-4827" bold />
        <Row label="Event" value="React Colombo Meetup" />
        <Row label="When" value="Fri, 12 Dec · 6:00 PM" />
        <Row label="Where" value="Trace Expert City, Colombo" />
        <Row label="Seats" value="2" />
        <Row label="Total (pay at venue)" value="LKR 3,000" bold />
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <Link to="/bookings"><Button>View my bookings</Button></Link>
        <Link to="/events"><Button variant="secondary">Browse more events</Button></Link>
      </div>
    </div>
  );
}