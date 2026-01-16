const STRAPI = import.meta.env.VITE_STRAPI_URL || "http://localhost:1337";

const abs = (url) => (url?.startsWith("http") ? url : `${STRAPI}${url}`);

const mapMediaToUrls = (media) => {
  if (!media) return [];
  if (Array.isArray(media)) {
    return media.map((m) => abs(m?.url || m?.attributes?.url)).filter(Boolean);
  }
  const arr = media?.data || [];
  return arr.map((m) => abs(m?.attributes?.url)).filter(Boolean);
};

export function mapProduct(p) {
 

  const variants = (p?.color || []).map((c) => ({
    name: c?.name || "",
    hex: c?.hex || "#ddd",
    images: mapMediaToUrls(c?.images),
  }));
  const allThumbs = variants.flatMap((v) => v.images || []).filter(Boolean);
  return {
    
    id: p?.slug || String(p?.id || ""),
    name: p?.title || "Untitled",
    price: p?.price ?? 0,
    description: p?.discreption || null,
    variants,
    thumb: allThumbs[0] || null,   // fallback
    allThumbs, 
  };
}




async function fetchJSON(path) {
  const res = await fetch(`${STRAPI}${path}`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getCategoryProducts(slug) {
  const url =
    `${STRAPI}/api/products?populate[category]=*&populate[color][populate]=images` +
    `&filters[category][slug][$eq]=${slug}&sort=createdAt:desc`;

  const res = await fetch(url);
  const json = await res.json();
  return (json.data || []).map(mapProduct);
}


export async function getProductBySlug(slug) {
  const url =
    `${STRAPI}/api/products?populate[category]=*&populate[color][populate]=images` +
    `&filters[slug][$eq]=${slug}`;

  const res = await fetch(url);
  const json = await res.json();
  const p = json.data?.[0];
  return p ? mapProduct(p) : null;
}

