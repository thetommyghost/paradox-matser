import CategoriesSection from "../components/CategoriesSection";

export default function Home() {
  return (
    <main className="w-full bg-white text-black">
      <section className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* LEFT */}
          <section className="bg-white border border-gray-200 rounded-2xl shadow-sm p-3">
            <div className="p-4">
              <h1 className="text-black font-extrabold text-4xl md:text-5xl uppercase tracking-tight">
                Paradox Studio
              </h1>

              <p className="text-gray-700 text-sm md:text-base font-medium mt-3 leading-6">
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
                nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat
                volutpat.
              </p>
            </div>

            {/* BIG IMAGE (كان PIC) */}
            <div className="mt-3 overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 h-[400px]">
              <img
                src="https://picsum.photos/900/700?random=77"
                alt="Hero"
                className="w-full h-full object-cover hover:scale-[1.02] transition duration-500"
                loading="lazy"
              />
            </div>
          </section>

          {/* RIGHT */}
          <section className="bg-white p-3">
            <div className="border border-gray-200 rounded-2xl p-3 space-y-3 shadow-sm">
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 h-[220px]">
                <img
                  src="https://picsum.photos/900/500?random=10"
                  alt="Pic 1"
                  className="w-full h-full object-cover hover:scale-[1.02] transition duration-500"
                  loading="lazy"
                />
              </div>

              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 h-[170px]">
                <img
                  src="https://picsum.photos/900/450?random=11"
                  alt="Pic 2"
                  className="w-full h-full object-cover hover:scale-[1.02] transition duration-500"
                  loading="lazy"
                />
              </div>

              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 h-[120px]">
                <img
                  src="https://picsum.photos/900/350?random=12"
                  alt="Pic 3"
                  className="w-full h-full object-cover hover:scale-[1.02] transition duration-500"
                  loading="lazy"
                />
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* ====== Categories سكشن (ينزل بالسكرول) ====== */}
      <CategoriesSection />
    </main>
  );
}
