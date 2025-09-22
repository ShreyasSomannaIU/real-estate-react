import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';


const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md px-6 py-4 sticky top-0 z-50">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        
        <Link to="/" className="text-2xl font-bold text-blue-600">RealEstatePro</Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
          <Link to="/about" className="text-gray-700 hover:text-blue-600">About</Link>
          <Link to={"/properties"}><button className="text-gray-700 hover:text-blue-600 cursor-pointer">Properties</button></Link>
          <Link to={"/contact"}><button className="text-gray-700 hover:text-blue-600 cursor-pointer">Contact</button></Link>
          <div className="space-x-4">
            <Link to={"/login"}><button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50">Login</button></Link>
            <Link to={"/signup"}><button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Sign Up</button></Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden mt-4 space-y-2 px-4">
          <Link to="/" className="block text-gray-700">Home</Link>
          <Link to="/about" className="block text-gray-700">About</Link>
          <div>
            <span className="block text-gray-700">Properties</span>
            <div className="ml-4 space-y-1">
              <Link to="/properties/apartments" className="block text-sm text-gray-600">Apartments</Link>
              <Link to="/properties/villas" className="block text-sm text-gray-600">Villas</Link>
              <Link to="/properties/commercial" className="block text-sm text-gray-600">Commercial</Link>
            </div>
          </div>
          <Link to="/contact" className="block text-gray-700">Contact</Link>
          <Link to="/login" className="block text-blue-600">Login</Link>
          <Link to="/signup" className="block text-blue-600">Sign Up</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
