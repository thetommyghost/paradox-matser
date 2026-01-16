import { useEffect, useState } from "react";
import ProductGrid from "../../components/ProductGrid";
import { getCategoryProducts } from "../../lib/productsFromStrapi";

export default function Animals() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    getCategoryProducts("animal")
      .then((data) => {
        console.log("ANIMALS DATA:", data);
        setItems(data);
      })
      .catch(console.error);
  }, []);

  return <ProductGrid title="Animals" items={items} basePath="/products/animals" />;
}
