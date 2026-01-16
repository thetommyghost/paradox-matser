import { useEffect, useMemo, useState } from "react";

export default function AutoThumb({ images = [], alt = "", interval = 1200, className = "" }) {
  const list = useMemo(() => images.filter(Boolean), [images]);
  const [i, setI] = useState(0);

  useEffect(() => {
    setI(0);
  }, [list.length]);

  useEffect(() => {
    if (list.length <= 1) return;
    const t = setInterval(() => {
      setI((x) => (x + 1) % list.length);
    }, interval);
    return () => clearInterval(t);
  }, [list.length, interval]);

  const src = list[i];

  if (!src) {
    return (
      <div className={`w-full h-full flex items-center justify-center text-xs text-gray-400 ${className}`}>
        No Image
      </div>
    );
  }

  return (
    <img
      key={src}
      src={src}
      alt={alt}
      className={`w-full h-full object-cover transition-opacity duration-500 ${className}`}
    />
  );
}
