import type { Category } from "../data/events";

export default function CategoryCard({ category }: { category: Category }) {
  return (
    <button
      className={`${category.bg} rounded-xl p-6 text-left hover:shadow transition w-full`}
    >
      <div className="text-3xl mb-6"></div>
      <h3 className="font-semibold text-slate-900">{category.name}</h3>
      <p className="text-sm text-slate-600">{category.count} events</p>
    </button>
  );
}