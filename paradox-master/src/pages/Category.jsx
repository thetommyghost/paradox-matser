import { useParams } from "react-router-dom";
import { CATEGORIES } from "../data/categories";
import CategoriesMenu from "../components/CategoriesMenu";

export default function Category() {
  const { category } = useParams();
  const current = CATEGORIES.find((c) => c.key === category);

  return (
    <main className="w-full min-h-[calc(100vh-64px)] bg-sky-500 border-t-2 border-black p-4">
      <div className="border-2 border-white p-4 space-y-6">
        {/* نفس المينيو فوق عشان التنقل */}
        <CategoriesMenu compact />

        <div className="bg-gray-300 border-2 border-white h-24 flex items-center justify-center">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-wide">
            {current ? current.label : "Category"}
          </h1>
        </div>

        {/* هون لاحقًا رح نعرض المنتجات من Firebase حسب category */}
        <div className="bg-gray-300 border-2 border-white p-6">
          <p className="font-bold">
            هنا رح تنعرض منتجات: <span className="uppercase">{category}</span>
          </p>
          <p className="text-sm opacity-80 mt-2">
            (بعد ما نربط Firebase: نفلتر المنتجات حسب category)
          </p>
        </div>
      </div>
    </main>
  );
}
