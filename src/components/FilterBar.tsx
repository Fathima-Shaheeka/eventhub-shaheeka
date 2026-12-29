interface FilterBarProps {
  search: string;
  setSearch: (value: string) => void;
}

export default function FilterBar({ search, setSearch }: FilterBarProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 grid grid-cols-1 md:grid-cols-5 gap-3">
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search events"
        className="border border-slate-200 rounded px-3 py-2 text-sm outline-none focus:border-primary-600"
      />
      <select className="border border-slate-200 rounded px-3 py-2 text-sm">
        <option>All categories</option>
        <option>Tech</option><option>Workshop</option><option>Music</option>
        <option>Business</option><option>Food</option>
      </select>
      <select className="border border-slate-200 rounded px-3 py-2 text-sm">
        <option>All cities</option><option>Colombo</option><option>Kandy</option>
        <option>Galle</option><option>Jaffna</option><option>Negombo</option>
      </select>
      <select className="border border-slate-200 rounded px-3 py-2 text-sm">
        <option>Any time</option><option>This weekend</option><option>This month</option>
      </select>
      <button
        onClick={() => setSearch("")}
        className="text-primary-600 font-medium text-sm hover:underline text-left md:text-center"
      >
        Clear filters
      </button>
    </div>
  );
}