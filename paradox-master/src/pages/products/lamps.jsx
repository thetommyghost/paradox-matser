import ProductGrid from "../../components/ProductGrid";
import { lampsProducts } from "../../data/productsDemo";

export default function Lamps() {
  return <ProductGrid title="Lamps" items={lampsProducts} basePath="/products/lamps" />;
}
