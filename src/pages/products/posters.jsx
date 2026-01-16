import { useEffect, useState } from "react";
import ProductGrid from "../../components/ProductGrid";
import { getCategoryProducts } from "../../lib/productsFromStrapi";

export default function Posters() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    getCategoryProducts("posters")
      .then((data) => {
        console.log("POSTERS DATA:", data);
        setItems(data);
      })
      .catch(console.error);
  }, []);

  return <ProductGrid title="Posters" items={items} basePath="/products/posters" />;
}
