import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-black text-white py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="mb-4">
              <span className="text-white font-bold text-xl tracking-tight">
                High Temple <span style={{ color: '#c9a84c' }}>Lamanai</span>
              </span>
            </div>
            <p className="text-gray-400 mb-4">
              Expert-guided tours to Lamanai, one of the most spectacular Maya archaeological sites in Belize — accessible only by boat up the New River Lagoon.
            </p>
          </div>

          <div>
            <h3 className="text-lg mb-4">Popular Tours</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/tours/lamanai-ruins-belize" className="hover:bg-[#c9a84c] hover:text-white transition-all px-2 py-1 rounded inline-block">Lamanai Ruins Tour</Link></li>
              <li><Link to="/tours/cave-tubing-belize" className="hover:bg-[#c9a84c] hover:text-white transition-all px-2 py-1 rounded inline-block">Cave Tubing</Link></li>
              <li><Link to="/tours/atm-cave-belize" className="hover:bg-[#c9a84c] hover:text-white transition-all px-2 py-1 rounded inline-block">ATM Cave Adventure</Link></li>
              <li><Link to="/tours/xunantunich-mayan-ruins" className="hover:bg-[#c9a84c] hover:text-white transition-all px-2 py-1 rounded inline-block">Xunantunich Ruins</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/" className="hover:bg-[#c9a84c] hover:text-white transition-all px-2 py-1 rounded inline-block">Home</Link></li>
              <li><Link to="/tours" className="hover:bg-[#c9a84c] hover:text-white transition-all px-2 py-1 rounded inline-block">All Tours</Link></li>
              <li><Link to="/about" className="hover:bg-[#c9a84c] hover:text-white transition-all px-2 py-1 rounded inline-block">About Lamanai</Link></li>
              <li><Link to="/gallery" className="hover:bg-[#c9a84c] hover:text-white transition-all px-2 py-1 rounded inline-block">Gallery</Link></li>
              <li><Link to="/location" className="hover:bg-[#c9a84c] hover:text-white transition-all px-2 py-1 rounded inline-block">Location</Link></li>
              <li><Link to="/booking" className="hover:bg-[#c9a84c] hover:text-white transition-all px-2 py-1 rounded inline-block">Book Now</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg mb-4">Contact Info</h3>
            <div className="text-gray-400 text-sm space-y-2">
              <p>Orange Walk District, Belize</p>
              <p className="mt-4">
                <a href="mailto:info@hightemplelamanai.com" className="hover:bg-[#c9a84c] hover:text-white transition-all px-2 py-1 rounded inline-block break-all">
                  info@hightemplelamanai.com
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="text-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} High Temple Lamanai. All rights reserved. | Expert Lamanai Tours, Orange Walk District, Belize</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
