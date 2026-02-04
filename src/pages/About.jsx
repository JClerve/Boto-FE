import { motion } from 'framer-motion';
import { Button } from '../components/common';

const About = () => {
  const values = [
    {
      title: "Quality First",
      desc: "We use only 280gsm+ heavyweight cotton, ensuring durability and that premium drape.",
      icon: "◆"
    },
    {
      title: "Ethical Production",
      desc: "All garments are produced in audited facilities with fair wages and safe conditions.",
      icon: "◈"
    },
    {
      title: "Limited Runs",
      desc: "We produce in small batches to minimize waste and maintain exclusivity.",
      icon: "◉"
    }
  ];

  const timeline = [
    { year: "2024", event: "boto THREADS Founded", desc: "Started in a small studio with one pattern and a vision." },
    { year: "2024", event: "First Drop Sold Out", desc: "The VOID collection sold out in 48 hours." },
    { year: "2025", event: "Expanded Line", desc: "Introduced Technical Layers and accessories." }
  ];

  return (
    <div className="min-h-screen bg-boto-900 pt-20">
      <div className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1600&q=80"
            alt="Workshop"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-boto-900 via-boto-900/80 to-boto-900" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-accent-glow tracking-[0.5em] text-sm uppercase mb-6 block"
          >
            Our Story
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold font-display mb-8 leading-tight"
          >
            Redefining<br />The Basics
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            We believe exceptional streetwear starts with the foundation.
            Every thread matters. Every stitch counts.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold font-display">The Craft</h2>
            <p className="text-gray-400 leading-relaxed text-lg">
              Born from frustration with fast fashion's disposable nature, boto THREADS was created
              to offer something different: garments that get better with age. We obsess over fabric
              weight, stitch density, and wash treatments.
            </p>
            <p className="text-gray-400 leading-relaxed text-lg">
              Our signature 280gsm cotton is sourced from Portuguese mills, then garment-dyed and
              enzyme-washed in Portugal. The result? A vintage feel that usually takes years to achieve,
              available from day one.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 mt-8">
              <div className="aspect-[3/4] bg-boto-800">
                <img src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&q=80" alt="Fabric" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="aspect-[3/4] bg-boto-800">
                <img src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80" alt="Detail" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-32">
          {values.map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-boto-800 border border-boto-700 p-8 hover:border-white/20 transition-colors group"
            >
              <div className="text-4xl text-accent-glow mb-4 font-serif">{value.icon}</div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-accent-glow transition-colors">{value.title}</h3>
              <p className="text-gray-400 leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="border-l-2 border-boto-700 ml-4 md:ml-0 space-y-12 mb-32">
          <h2 className="text-3xl font-bold font-display ml-8 mb-12">Timeline</h2>
          {timeline.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 md:pl-12"
            >
              <div className="absolute -left-[9px] top-0 w-4 h-4 bg-accent-glow rounded-full" />
              <span className="text-accent-glow font-bold text-sm tracking-wider block mb-1">{item.year}</span>
              <h3 className="text-xl font-bold mb-2">{item.event}</h3>
              <p className="text-gray-500 max-w-2xl">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="bg-boto-800 rounded-sm p-8 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-glow to-transparent opacity-50" />
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">Join the Collective</h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-8">
            Subscribe for early access to drops, exclusive content, and member-only pricing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-boto-900 border border-boto-700 px-6 py-3 focus:outline-none focus:border-white transition-colors"
            />
            <Button className="px-8">Subscribe</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
