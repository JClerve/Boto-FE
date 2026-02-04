import { Button } from '../common';

const Footer = () => (
  <footer className="bg-black py-12 border-t border-boto-700">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-8 mb-8">
        <div>
          <h3 className="text-2xl font-bold font-display mb-4">boto</h3>
          <p className="text-gray-500 text-sm">
            Elevated streetwear essentials for the modern individual.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Shop</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Accessories</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Support</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Newsletter</h4>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter email"
              className="bg-boto-800 border border-boto-700 px-4 py-2 text-sm focus:outline-none focus:border-white transition-colors w-full"
            />
            <Button className="px-4">→</Button>
          </div>
        </div>
      </div>
      <div className="pt-8 border-t border-boto-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
        <p>© 2024 boto Threads. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">TikTok</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
