const STRAPI = import.meta.env.VITE_STRAPI_URL || "http://localhost:1337";

export async function strapiGet(path) {
  const res = await fetch(`${STRAPI}${path}`);
  if (!res.ok) throw new Error(`Strapi error ${res.status}`);
  return res.json();
}

export function strapiImage(url) {
  if (!url) return "";
  return url.startsWith("http") ? url : `${STRAPI}${url}`;
}

/**
 * يحوّل Product من Strapi لنفس شكل الديمو اللي عندك
 * (عدّل المفاتيح حسب شكل الديمو عندك لو مختلف)
 */
export function mapStrapiProduct(p) {
  const a = p.attributes;

  const firstImg = a.images?.data?.[0]?.attributes?.url;

  return {
    id: a.slug || String(p.id),        // نستخدم slug كـ id للراوت
    name: a.title,                     // أو title حسب الديمو عندك
    price: a.price,
    description: a.description,
    image: strapiImage(firstImg),      // الصورة
    images: (a.images?.data || []).map((img) => strapiImage(img.attributes.url)),
    colors: a.colors || [],            // لو مخزنها JSON
  };
}
