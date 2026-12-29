import { Link } from "react-router-dom";
import { categories } from "../data/events";
import CategoryCard from "../components/CategoryCard";
import Button from "../components/Button";

export default function HomePage() {
  return (
    <div className="max-w-10xl mx-auto px-6 py-12 ">
      <section className="bg-emerald-700 rounded-xl px-6 py-10 md:px-10 ">
        <p className="text-xs font-bold tracking-widest text-white">
          WORKSHOPS · CONCERTS · MEETUPS ACROSS SRI LANKA
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-white mt-4 max-w-2xl">
          Find something worth showing up for this weekend.
        </h1>
        <p className="text-white mt-3 max-w-xl">
          Browse local events, save the ones you like and book a seat in under a minute.
        </p>

        <div className="mt-8 flex flex-col md:flex-row gap-3">
          <input
            placeholder="Search by event, venue or city"
            className="flex-1 border border-slate-200 rounded px-4 py-3 text-sm outline-none focus:border-primary-600"
          />
          <select className="border border-slate-200 rounded px-4 py-3 text-sm">
            <option>All cities</option>
            <option>Colombo</option>
            <option>Kandy</option>
            <option>Galle</option>
            <option>Jaffna</option>
          </select>
          <Link to="/events" className="">
           <Button variant="accent">Find events</Button>
          </Link>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Browse by category</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((category) => (
            <CategoryCard key={category.name} category={category} />
          ))}
        </div>
      </section>
    </div>
  );
}