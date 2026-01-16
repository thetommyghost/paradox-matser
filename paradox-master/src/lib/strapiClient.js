const STRAPI_URL = import.meta.env.VITE_STRAPI_URL || "http://localhost:1337";

export async function strapiFetch(path) {
  const res = await fetch(`${STRAPI_URL}${path}`);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Strapi ${res.status}: ${text}`);
  }
  return res.json();
}

export function toAbsoluteUrl(url) {
  if (!url) return "";
  return url.startsWith("http") ? url : `${STRAPI_URL}${url}`;
}
