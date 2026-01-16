import ProductDetailsLayout from "../../components/ProductDetailsLayout";
import { animalsProducts } from "../../data/productsDemo";

export default function AnimalDetails() {
  return (
    <ProductDetailsLayout
      title="Animals"
      items={animalsProducts}
      basePath="/products/animals"
    />
  );
}
