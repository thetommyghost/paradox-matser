import CategoriesMenu from "../components/CategoriesMenu";

export default function Products() {
  return (
    <main className="w-full min-h-[calc(100vh-64px)] bg-sky-500 border-t-2 border-black p-4">
      <div className="border-2 border-white p-4 space-y-6">
        <div className="bg-gray-300 border-2 border-white h-24 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide">
            PRODUCTS
          </h1>
        </div>

        <CategoriesMenu />
      </div>
    </main>
  );
}
