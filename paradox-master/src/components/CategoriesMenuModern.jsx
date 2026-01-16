import { NavLink } from "react-router-dom";
import { CATEGORIES } from "../data/categories";

export default function CategoriesMenuModern() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {CATEGORIES.map((c) => (
        <NavLink
          key={c.key}
          to={`/products/${c.key}`}
          className={({ isActive }) =>
            [
              "group rounded-2xl border bg-white px-5 py-6",
              "shadow-sm hover:shadow-md transition-all duration-300",
              "hover:-translate-y-0.5 active:translate-y-0",
              "flex items-center justify-center text-center",
              isActive ? "border-black ring-1 ring-black" : "border-gray-200",
            ].join(" ")
          }
        >
          <div className="flex flex-col items-center gap-2">
            <div className="h-10 w-10 rounded-xl bg-gray-100 flex items-center justify-center">
              <span className="text-lg">★</span>
            </div>
            <span className="font-extrabold uppercase tracking-wide text-black">
              {c.label}
            </span>
            <span className="text-xs text-gray-500 group-hover:text-gray-700 transition">
              Tap to explore
            </span>
          </div>
        </NavLink>
      ))}
    </div>
  );
}
