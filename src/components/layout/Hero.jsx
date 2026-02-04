import { motion } from 'framer-motion';
import { Button } from '../common';

const Hero = () => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden bg-boto-900">
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-b from-boto-900/50 via-boto-900/80 to-boto-900" />
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10 }}
        className="absolute inset-0"
      >
        <img
          src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1600&q=80"
          alt="Hero background"
          className="w-full h-full object-cover opacity-40"
        />
      </motion.div>
    </div>

    <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <span className="inline-block py-1 px-3 border border-white/20 rounded-full text-xs tracking-[0.3em] mb-6 text-gray-300">
          EST. 2024
        </span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-6 font-display"
      >
        <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">boto</span>
        <span className="block text-transparent bg-clip-text bg-gradient-to-b from-gray-400 to-gray-600 relative">
          THREADS
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1, delay: 1.2 }}
            className="absolute -bottom-2 left-0 h-[2px] bg-accent-glow"
          />
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light"
      >
        Elevated basics for the modern silhouette. Premium heavyweight cotton, dropped shoulders, and architectural cuts.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <Button className="px-8 py-4 text-base">Shop Collection</Button>
        <Button variant="ghost" className="px-8 py-4 text-base">Lookbook</Button>
      </motion.div>
    </div>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2, duration: 1 }}
      className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
    >
      <span className="text-xs tracking-widest uppercase">Scroll</span>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      </motion.div>
    </motion.div>
  </section>
);

export default Hero;
