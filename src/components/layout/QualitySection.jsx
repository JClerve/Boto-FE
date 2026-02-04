const QualitySection = () => (
  <section className="py-24 bg-boto-800 border-y border-boto-700">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">Quality in Every Thread</h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            We source only 280gsm+ heavyweight cotton, pre-shrunk and garment-dyed for that perfect vintage feel.
            Each piece undergoes quality control checks to ensure longevity and comfort.
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div className="border-l-2 border-accent-glow pl-4">
              <h4 className="font-bold text-xl mb-1">280gsm</h4>
              <p className="text-sm text-gray-500">Heavyweight Cotton</p>
            </div>
            <div className="border-l-2 border-accent-glow pl-4">
              <h4 className="font-bold text-xl mb-1">Enzyme</h4>
              <p className="text-sm text-gray-500">Vintage Wash</p>
            </div>
            <div className="border-l-2 border-accent-glow pl-4">
              <h4 className="font-bold text-xl mb-1">Dropped</h4>
              <p className="text-sm text-gray-500">Shoulder Cut</p>
            </div>
            <div className="border-l-2 border-accent-glow pl-4">
              <h4 className="font-bold text-xl mb-1">Pre-Shrunk</h4>
              <p className="text-sm text-gray-500">True to Size</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/5] bg-boto-700 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80"
              alt="Craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-accent-glow/10 border border-accent-glow/30 backdrop-blur-sm p-6 flex flex-col justify-center">
            <span className="text-3xl font-bold text-accent-glow">100%</span>
            <span className="text-sm text-gray-300 uppercase tracking-wider">Premium Cotton</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default QualitySection;
