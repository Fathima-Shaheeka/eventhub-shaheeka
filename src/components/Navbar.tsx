import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/events",     label: "Events" },
  { to: "/bookings",   label: "My bookings" },
  { to: "/favourites", label: "Favourites (2)" },
];

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-slate-900">
          <span className="w-8 h-8 rounded bg-primary-600 flex items-center justify-center text-white">
            📅
          </span>
          EventHub
        </Link>
        <nav className="flex gap-6 text-sm">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                isActive
                  ? "text-primary-600 font-semibold border-b-2 border-primary-600 pb-1"
                  : "text-slate-600 hover:text-primary-600"
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}