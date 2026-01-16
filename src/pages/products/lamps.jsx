import { useEffect, useState } from "react";
import ProductGrid from "../../components/ProductGrid";
import { getCategoryProducts } from "../../lib/productsFromStrapi";

export default function Lamps() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    getCategoryProducts("lamps").then((data) => {
      console.log("LAMPS DATA:", data);
      setItems(data);
    });
  }, []);
  

  return <ProductGrid title="Lamps" items={items} basePath="/products/lamps" />;
}
