import { motion } from 'framer-motion';

const ColorSelector = ({ colors, selected, onSelect }) => (
  <div className="flex gap-3">
    {colors.map((color, idx) => (
      <button
        key={idx}
        onClick={() => onSelect(color)}
        className={`w-8 h-8 rounded-full border-2 transition-all duration-200 ${
          selected === color ? 'border-white scale-110' : 'border-transparent hover:scale-105'
        }`}
        style={{ backgroundColor: color }}
        aria-label={`Select color ${idx + 1}`}
      >
        {selected === color && (
          <motion.div
            layoutId="color-ring"
            className="w-full h-full rounded-full border-2 border-white"
            initial={false}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          />
        )}
      </button>
    ))}
  </div>
);

export default ColorSelector;
