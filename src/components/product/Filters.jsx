const Filters = ({ activeFilter, onFilterChange }) => {
  const categories = ["All", "Oversized", "Graphic", "Box Fit", "Vintage", "Performance"];

  return (
    <div className="flex flex-wrap gap-2 justify-center mb-12">
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => onFilterChange(cat)}
          className={`px-6 py-2 text-sm tracking-wide transition-all duration-300 ${
            activeFilter === cat
              ? 'bg-white text-boto-900'
              : 'bg-boto-800 text-gray-400 hover:text-white hover:bg-boto-700'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default Filters;
