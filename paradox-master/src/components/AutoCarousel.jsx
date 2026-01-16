import { useEffect, useMemo, useState } from "react";

export default function AutoCarousel({ images = [], visible = 4, autoMs = 2000 }) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const total = images.length;
  const maxIndex = useMemo(
    () => (total <= visible ? 0 : total - visible),
    [total, visible]
  );

  const goNext = () => setIndex((i) => Math.min(maxIndex, i + 1));
  const goPrev = () => setIndex((i) => Math.max(0, i - 1));

  useEffect(() => {
    if (maxIndex === 0) return;
    const t = setInterval(() => {
      setIndex((i) => {
        let next = i + dir;
        if (next >= maxIndex) { next = maxIndex; setDir(-1); }
        if (next <= 0) { next = 0; setDir(1); }
        return next;
      });
    }, autoMs);
    return () => clearInterval(t);
  }, [autoMs, dir, maxIndex]);

  const translatePercent = (index * 100) / visible;

  return (
    <div className="relative">
      <button
        onClick={goPrev}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10
                   h-10 w-10 rounded-full bg-white/90 border border-gray-200
                   shadow-sm hover:shadow-md transition"
        aria-label="Previous"
      >
        ←
      </button>

      <button
        onClick={goNext}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10
                   h-10 w-10 rounded-full bg-white/90 border border-gray-200
                   shadow-sm hover:shadow-md transition"
        aria-label="Next"
      >
        →
      </button>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${translatePercent}%)` }}
        >
          {images.map((src, i) => (
            <div key={i} className="w-1/2 md:w-1/4 p-3 flex-shrink-0">
              <div className="rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                <img
                  src={src}
                  alt="product"
                  className="h-28 md:h-32 w-full object-cover hover:scale-[1.03] transition duration-300"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* dots */}
      <div className="mt-3 flex justify-center gap-2">
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={[
              "h-2.5 w-2.5 rounded-full transition",
              i === index ? "bg-black" : "bg-gray-300 hover:bg-gray-400",
            ].join(" ")}
            aria-label={`Go to ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
