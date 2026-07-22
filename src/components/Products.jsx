import Category from "./Category";

function Products({ selected, setSelected, filteredProducts }) {
  return (
    <>
      {/* CATEGORY */}
      <Category selected={selected} setSelected={setSelected} />

      {/* PRODUCTS */}
      <section className="px-10 py-16">
        <h2 className="text-3xl font-serif mb-10">Featured Pieces</h2>

        <div className="grid md:grid-cols-4 gap-8">
          {filteredProducts.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-[300px] object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <h3 className="mt-4 text-lg text-white">{item.name}</h3>
              <p className="text-gray-400">${item.price}</p>

            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Products;