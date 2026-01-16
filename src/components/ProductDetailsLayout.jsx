import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import QuickBuyModal from "./QuickBuyModal";

export default function ProductDetailsLayout({ title, items, basePath }) {
  const { id } = useParams(); // id = slug
  const nav = useNavigate();

  const product = useMemo(() => items.find((x) => x.id === id), [items, id]);

  const variants = product?.variants || [];
  const [variantIndex, setVariantIndex] = useState(0);
  const [imgIndex, setImgIndex] = useState(0);

  // ✅ المودال
  const [buyOpen, setBuyOpen] = useState(false);

  useEffect(() => {
    setVariantIndex(0);
    setImgIndex(0);
    setBuyOpen(false);
  }, [id]);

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

  const activeVariant = variants[variantIndex] || null;
  const images = activeVariant?.images || [];
  const current = images[imgIndex] || images[0] || null;

  return (
    <main className="w-full min-h-[calc(100vh-64px)] bg-white text-black">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <button onClick={() => nav(basePath)} className="text-sm underline">
          ← Back to {title}
        </button>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-[280px,1fr] gap-6">
          {/* LEFT */}
          <aside className="border border-gray-200 rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-lg">Options</h2>
            <p className="text-sm text-gray-600 mt-1">Pick a color</p>

            {variants.length ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {variants.map((v, i) => (
                  <button
                    key={`${v.name}-${i}`}
                    onClick={() => {
                      setVariantIndex(i);
                      setImgIndex(0);
                    }}
                    className={[
                      "h-10 w-10 rounded-full border transition",
                      i === variantIndex
                        ? "border-black ring-2 ring-black/20"
                        : "border-gray-200 hover:border-gray-300",
                    ].join(" ")}
                    title={v.name}
                    aria-label={v.name}
                    style={{ backgroundColor: v.hex || "#ddd" }}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-4 text-sm text-gray-500">
                No colors/variants for this product.
              </div>
            )}

            {/* ✅ BUY بدل Add to Cart */}
            <button
              onClick={() => setBuyOpen(true)}
              className="mt-5 w-full bg-black text-white font-bold py-3 rounded-xl hover:bg-gray-800 transition"
            >
              Buy Now
            </button>

            <div className="mt-5">
              <h3 className="font-bold">Info</h3>
              <p className="text-sm text-gray-600 mt-2 leading-6">
                {typeof product.description === "string"
                  ? product.description
                  : "This product has rich description in Strapi."}
              </p>
            </div>
          </aside>

          {/* RIGHT */}
          <section className="border border-gray-200 rounded-2xl p-5 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">{product.name}</h1>
                <div className="text-gray-600 mt-1">{product.price} ILS</div>
              </div>

              {activeVariant?.name && (
                <div className="text-sm text-gray-600">
                  Color:{" "}
                  <span className="font-semibold text-black">
                    {activeVariant.name}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-4 bg-gray-100 rounded-2xl overflow-hidden h-[360px] md:h-[520px] flex items-center justify-center">
              {current ? (
                <img
                  src={current}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-sm text-gray-400">No images for this color</div>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button
                    key={img}
                    onClick={() => setImgIndex(i)}
                    className={[
                      "h-20 w-24 flex-shrink-0 rounded-xl overflow-hidden border transition",
                      i === imgIndex
                        ? "border-black"
                        : "border-gray-200 hover:border-gray-300",
                    ].join(" ")}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* ✅ الفورم */}
        <QuickBuyModal
          open={buyOpen}
          onClose={() => setBuyOpen(false)}
          product={product}
          selectedColor={activeVariant?.name || ""}
        />
      </div>
    </main>
  );
}
