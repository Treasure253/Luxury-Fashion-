function Deals() {
  const deals = [
    {
      name: "Hand Bags",
      discount: "30% OFF",
      price: "$150",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3",
    },
    {
      name: "Perfumes",
      discount: "20% OFF",
      price: "$100",
      image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539",
    },
    {
      name: "Jewelry",
      discount: "15% OFF",
      price: "$100",
      image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638",
    },
    {
      name: "Sweaters",
      discount: "25% OFF",
      price: "$120",
      image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246",
    },
    {
      name: "Travel Bags",
      discount: "35% OFF",
      price: "$250",
      image: "https://images.unsplash.com/photo-1526178613658-3f1622045557",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-[#f5f1ea] to-[#e8dfd2] text-black px-10 py-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Special Deals</h2>
        <span className="cursor-pointer">›</span>
      </div>


      <div className="flex gap-6 overflow-x-auto">
        {deals.map((item, index) => (
          <div
            key={index}
            className="min-w-[220px] bg-white rounded-lg overflow-hidden shadow-sm"
          >


            <img
              src={`${item.image}?auto=format&fit=crop&w=600&q=80`}
              alt={item.name}
              className="w-full h-[200px] object-cover"
            />

            
            <div className="p-3">
              <p className="text-sm font-medium">{item.name}</p>

              <p className="text-orange-600 font-bold">{item.price}</p>

              <p className="text-xs text-orange-500">{item.discount}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Deals;
