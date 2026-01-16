import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductDetailsLayout from "../../components/ProductDetailsLayout";
import { getProductBySlug } from "../../lib/productsFromStrapi";

export default function PosterDetails() {
  const { id } = useParams(); // id = slug
  const [items, setItems] = useState([]);

  useEffect(() => {
    getProductBySlug(id)
      .then((p) => setItems(p ? [p] : []))
      .catch(console.error);
  }, [id]);

  return (
    <ProductDetailsLayout
      title="Posters"
      items={items}
      basePath="/products/posters"
    />
  );
}
