import { NavLink } from "react-router-dom";
import { CATEGORIES } from "../data/categories";

export default function CategoriesMenu({ compact = false }) {
 const base =
  "bg-white text-black font-extrabold uppercase tracking-wide " +
  "border-2 border-gray-200 hover:bg-gray-100 hover:delay-50 transition";

const size = compact
  ? "h-20 text-sm"
  : "h-28 md:h-32 text-xl md:text-2xl";

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {CATEGORIES.map((c) => (
          <NavLink
            key={c.key}
            to={`/products/${c.key}`}
            className={({ isActive }) =>
              `${base} ${size} flex items-center justify-center text-center ${
                isActive ? "outline outline-2 outline-black" : ""
              }`
            }
          >
            {c.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
