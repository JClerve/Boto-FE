const Button = ({ children, onClick, variant = "primary", className = "", disabled = false }) => {
  const baseStyles = "px-6 py-3 font-medium transition-all duration-300 transform active:scale-95 rounded-sm tracking-wide text-sm uppercase";
  const variants = {
    primary: "bg-white text-boto-900 hover:bg-gray-200 hover:shadow-lg hover:shadow-white/10",
    secondary: "bg-boto-700 text-white border border-boto-600 hover:border-white/30 hover:bg-boto-600",
    ghost: "bg-transparent text-white border border-white/20 hover:bg-white/5",
    accent: "bg-accent-glow text-white hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/25"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
