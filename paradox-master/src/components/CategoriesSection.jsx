import { NavLink } from "react-router-dom";
import AutoCarousel from "./AutoCarousel";

const CATEGORIES = [
  { key: "lamps", label: "Lamps" },
  { key: "animals", label: "Animals" },
  { key: "music", label: "Music" },
  { key: "posters", label: "Posters" },
];

export default function CategoriesSection() {
  const sliderImages = Array.from({ length: 12 }).map(
    (_, i) => `https://picsum.photos/600/400?random=${200 + i}`
  );

  return (
    <section className="w-full mt-10">
      <div className="max-w-6xl mx-auto px-4 pb-10 space-y-6">
        {/* عنوان */}
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold">Categories</h2>
            <p className="text-gray-600 mt-1">Choose where you want to start.</p>
          </div>
        </div>

        {/* كبسات مودرن */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map((c) => (
            <NavLink
              key={c.key}
              to={`/products/${c.key}`}
              className={({ isActive }) =>
                [
                  "rounded-2xl border bg-white px-5 py-6 text-center",
                  "shadow-sm hover:shadow-md transition-all duration-300",
                  "hover:-translate-y-0.5 active:translate-y-0",
                  isActive ? "border-black ring-1 ring-black" : "border-gray-200",
                ].join(" ")
              }
            >
              <div className="mx-auto mb-3 h-11 w-11 rounded-xl bg-gray-100 grid place-items-center">
                <span className="text-lg">★</span>
              </div>
              <div className="font-extrabold uppercase tracking-wide text-black">
                {c.label}
              </div>
              <div className="text-xs text-gray-500 mt-1">Tap to explore</div>
            </NavLink>
          ))}
        </div>

        {/* سلايدر تحتهم */}
        <div className="mt-2">
          <h3 className="text-xl font-extrabold mb-3">Featured</h3>
          <AutoCarousel images={sliderImages} visible={4} autoMs={2000} />
        </div>

        {/* INFO */}
        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6">
          <h3 className="text-3xl font-extrabold">INFO</h3>
          <p className="text-gray-600 mt-2">
            You’ll replace these images later (admin will add them). Cart is saved locally.
          </p>
        </div>
      </div>
    </section>
  );
}
