import { strapiFetch, toAbsoluteUrl } from "./strapiClient";

// ✅ عدّل هاي الماب مرة وحدة إذا كان شكل الديمو عندك مختلف
function mapToDemoShape(p) {
  const a = p.attributes;

  const images = (a.images?.data || []).map((img) =>
    toAbsoluteUrl(img.attributes?.url)
  );

  return {
    // مهم: نخلي id يساوي slug عشان الراوت /:id يشتغل
    id: a.slug || String(p.id),

    // أسماء شائعة بالديمو
    name: a.title,
    title: a.title,

    price: a.price,
    description: a.description,

    // صورة رئيسية (أول صورة)
    image: images[0] || "",
    images,

    // ألوان (لو مخزنها JSON في Strapi)
    colors: a.colors || [],
  };
}

export async function getProductsByCategorySlug(categorySlug) {
  const json = await strapiFetch(
    `/api/products?populate=*&filters[category][slug][$eq]=${categorySlug}&sort=createdAt:desc`
  );
  return json.data.map(mapToDemoShape);
}

export async function getProductBySlug(slug) {
  const json = await strapiFetch(
    `/api/products?populate=*&filters[slug][$eq]=${slug}`
  );
  const one = json.data?.[0];
  return one ? mapToDemoShape(one) : null;
}
