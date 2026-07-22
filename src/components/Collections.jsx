function Collections() {
  const items = [
    {
      name: "Hand Bags",
      image:
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1000&auto=format&fit=crop",
    },
    {
      name: "Wallets",
      image:
        "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=1000&auto=format&fit=crop",
    },
    {
      name: "Jewelry",
      image:
        "https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=1000&auto=format&fit=crop",
    },
    {
      name: "Perfumes",
      image:
        "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1000&auto=format&fit=crop",
    },
    {
      name: "Tops",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop",
    },
    {
      name: "Makeup",
      image:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-[#111111] to-[#f5f1ea] text-black py-20 px-10">
      <div className="text-center mb-16">
        <h2 className="text-2xl md:text-3xl font-serif">
          Explore a Selection of Our Creations
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {items.map((item, index) => (
          <div key={index} className="group cursor-pointer">
            <div className="relative overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="w-full h-[320px] object-cover group-hover:scale-105 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition duration-500 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition duration-500 uppercase tracking-widest text-sm">
                  View Collection
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm text-center tracking-wide">
              {item.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Collections;
