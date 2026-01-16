import ProductDetailsLayout from "../../components/ProductDetailsLayout";
import { lampsProducts } from "../../data/productsDemo";

export default function LampDetails() {
  return (
    <ProductDetailsLayout
      title="Lamps"
      items={lampsProducts}
      basePath="/products/lamps"
    />
  );
}
