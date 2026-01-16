import ProductDetailsLayout from "../../components/ProductDetailsLayout";
import { musicProducts } from "../../data/productsDemo";

export default function MusicDetails() {
  return (
    <ProductDetailsLayout
      title="Music"
      items={musicProducts}
      basePath="/products/music"
    />
  );
}
