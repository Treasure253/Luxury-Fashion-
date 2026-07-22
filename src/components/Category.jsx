function Category({ selected, setSelected }) {
  const categories = [
    "all",
    "handbags",
    "women",
    "men",
    "children",
    "tops",
    "perfume",
    "crochet",
    "shoes",
    "watch"
  ];

  return (
    <div className="px-10 pt-10">
      <h2 className="text-2xl font-serif mb-6">Categories</h2>

      <div className="flex flex-wrap gap-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`border px-4 py-1 uppercase text-sm transition ${
              selected === cat
                ? "bg-white text-black"
                : "hover:bg-white hover:text-black"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Category;