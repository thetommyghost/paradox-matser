import { Link } from "react-router-dom";
import AutoThumb from "./AutoThumb";
import { useState } from "react";
import QuickBuyModal from "./QuickBuyModal";


export default function ProductGrid({ title, items, basePath }) {
  const [buyOpen, setBuyOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  return (
    <main className="w-full min-h-[calc(100vh-64px)] bg-white text-black">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>
        <p className="text-gray-600 mt-2">Browse the collection</p>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((p) => (
            <Link
              key={p.id}
              to={`${basePath}/${p.id}`}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <div className="h-36 md:h-44 bg-gray-100 overflow-hidden">
              {p.thumb ? (
                <AutoThumb
                images={p.allThumbs?.length ? p.allThumbs : [p.thumb]}
                alt={p.name}
                interval={3000}
              />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">
                  No Image
                </div>
              )}



              </div>

              <div className="p-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-sm md:text-base">{p.name}</h3>
                  <span className="font-bold text-sm">{p.price} ILS</span>
                </div>
                <div className="text-xs text-gray-500 mt-1">Tap to view</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
