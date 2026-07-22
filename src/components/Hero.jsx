function Hero() {
  return (
    <section className="relative h-screen">
      {/* BACKGROUND IMAGE */}
      <img
        src="https://images.pexels.com/photos/27601335/pexels-photo-27601335.jpeg"
        alt="Opemipo Kimono"
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#C7B299]/60"></div>

      {/* CONTENT */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
        <p className="uppercase tracking-[0.3em] text-sm mb-3">Women</p>

        <h1 className="text-3xl md:text-5xl font-serif mb-4">
          Introducing The Opemipo Kimono
        </h1>

        <button className="border border-white px-6 py-2 hover:bg-white hover:text-black transition">
          Discover the Collection
        </button>
      </div>
    </section>
  );
}

export default Hero;
