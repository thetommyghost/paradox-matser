import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { addToCart } from "../utils/cart";

export default function ProductDetailsLayout({ title, items, basePath }) {
  const { id } = useParams();
  const nav = useNavigate();

  const product = useMemo(() => items.find((x) => x.id === id), [items, id]);

  const variants = product?.variants || {};
  const variantKeys = Object.keys(variants);
  const [variant, setVariant] = useState(variantKeys[0] || "");
  const [index, setIndex] = useState(0);

  if (!product) {
    return (
      <main className="w-full min-h-[calc(100vh-64px)] bg-white text-black">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <button onClick={() => nav(basePath)} className="text-sm underline">
            ← Back
          </button>
          <div className="mt-6 font-bold">Product not found.</div>
        </div>
      </main>
    );
  }

  const images = variants[variant] || [];
  const current = images[index] || images[0];

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  return (
    <main className="w-full min-h-[calc(100vh-64px)] bg-white text-black">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between">
          <button onClick={() => nav(basePath)} className="text-sm underline">
            ← Back to {title}
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-[220px,1fr] gap-6">
          {/* LEFT: variants + add */}
          <aside className="border border-gray-200 rounded-xl p-4 shadow-sm">
            <h2 className="font-bold text-lg">Options</h2>
            <p className="text-sm text-gray-600 mt-1">Choose a variant</p>

            <div className="mt-4 flex md:flex-col gap-2">
              {variantKeys.map((v) => (
                <button
                  key={v}
                  onClick={() => {
                    setVariant(v);
                    setIndex(0);
                  }}
                  className={[
                    "px-3 py-2 rounded-lg border text-sm font-semibold transition",
                    variant === v
                      ? "border-black bg-black text-white"
                      : "border-gray-200 bg-white hover:bg-gray-50",
                  ].join(" ")}
                >
                  {v}
                </button>
              ))}
            </div>

            <button
              onClick={() =>
                addToCart({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  variant,
                  image: images[0],
                  category: title.toLowerCase(),
                })
              }
              className="mt-4 w-full bg-black text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Add to Cart
            </button>
          </aside>

          {/* RIGHT: big slider */}
          <section className="border border-gray-200 rounded-xl p-4 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">{product.name}</h1>
                <div className="text-gray-600 mt-1">{product.price} ILS</div>
              </div>

              <div className="text-sm text-gray-600">
                Variant: <span className="font-semibold text-black">{variant}</span>
              </div>
            </div>

            <div className="mt-4 relative bg-gray-100 rounded-xl overflow-hidden h-[360px] md:h-[520px]">
              {current && (
                <img src={current} alt={product.name} className="w-full h-full object-cover" />
              )}

              {images.length > 1 && (
                <>
                  <button
                    onClick={prev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 border border-gray-200 font-bold hover:bg-white transition"
                  >
                    ←
                  </button>
                  <button
                    onClick={next}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 border border-gray-200 font-bold hover:bg-white transition"
                  >
                    →
                  </button>
                </>
              )}
            </div>

            {/* thumbs */}
            <div className="mt-4 flex gap-3 overflow-x-auto">
              {images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setIndex(i)}
                  className={[
                    "h-20 w-24 flex-shrink-0 rounded-lg overflow-hidden border transition",
                    i === index ? "border-black" : "border-gray-200 hover:border-gray-300",
                  ].join(" ")}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
