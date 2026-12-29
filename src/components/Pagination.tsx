export default function Pagination() {
  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      <button className="w-9 h-9 rounded bg-primary-600 text-white font-semibold">1</button>
      <button className="w-9 h-9 rounded border border-slate-200 hover:bg-slate-50">2</button>
      <button className="px-3 h-9 rounded border border-slate-200 hover:bg-slate-50 text-sm">
        Next →
      </button>
    </div>
  );
}