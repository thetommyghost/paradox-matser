import ProductDetailsLayout from "../../components/ProductDetailsLayout";
import { postersProducts } from "../../data/productsDemo";

export default function PosterDetails() {
  return (
    <ProductDetailsLayout
      title="Posters"
      items={postersProducts}
      basePath="/products/posters"
    />
  );
}
