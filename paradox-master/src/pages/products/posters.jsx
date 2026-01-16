import ProductGrid from "../../components/ProductGrid";
import { postersProducts } from "../../data/productsDemo";

export default function Posters() {
  return <ProductGrid title="Posters" items={postersProducts} basePath="/products/posters" />;
}
