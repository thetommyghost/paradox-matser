import { useEffect, useState } from "react";
import ProductGrid from "../../components/ProductGrid";
import { getCategoryProducts } from "../../lib/productsFromStrapi";

export default function Music() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    getCategoryProducts("music")
      .then((data) => {
        console.log("MUSIC DATA:", data);
        setItems(data);
      })
      .catch(console.error);
  }, []);

  return <ProductGrid title="Music" items={items} basePath="/products/music" />;
}
