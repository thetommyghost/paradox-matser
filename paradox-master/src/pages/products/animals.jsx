import ProductGrid from "../../components/ProductGrid";
import { animalsProducts } from "../../data/productsDemo";

export default function Animals() {
  return <ProductGrid title="Animals" items={animalsProducts} basePath="/products/animals" />;
}
