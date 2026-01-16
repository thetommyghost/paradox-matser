import ProductGrid from "../../components/ProductGrid";
import { musicProducts } from "../../data/productsDemo";

export default function Music() {
  return <ProductGrid title="Music" items={musicProducts} basePath="/products/music" />;
}
