const SizeSelector = ({ sizes, selected, onSelect }) => (
  <div className="flex gap-2">
    {sizes.map(size => (
      <button
        key={size}
        onClick={() => onSelect(size)}
        className={`w-10 h-10 flex items-center justify-center text-xs font-medium border transition-all duration-200 ${
          selected === size
            ? 'bg-white text-boto-900 border-white'
            : 'bg-transparent text-gray-400 border-boto-600 hover:border-gray-400'
        }`}
      >
        {size}
      </button>
    ))}
  </div>
);

export default SizeSelector;
