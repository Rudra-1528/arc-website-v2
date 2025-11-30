import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';
import arcLogo from '../assets/arc-favicon.jpg'; // Uncomment when image is ready

const Navbar = ({ isDark, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Added 'Thoughts' to this list
  const navItems = ['Home', 'Applications', 'News', 'Team', 'Thoughts'];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 py-4">
      <div className="glass-panel max-w-7xl mx-auto px-6 py-3 flex justify-between items-center relative">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3 group">
           {/* Temporary Placeholder Circle - Replace with <img> when ready */}
           <img src={arcLogo} alt="ARC Logo" className="w-8 h-8 rounded-full object-cover group-hover:scale-105 transition-transform" />

           <span className="text-2xl font-bold tracking-tighter text-white dark:text-white">
             ARC
           </span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-8 font-medium text-sm tracking-wide text-gray-300">
          {navItems.map((item) => (
            <Link 
              key={item}
              to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} 
              className="hover:text-arcRed transition-colors relative group"
            >
              {item.toUpperCase()}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-arcRed transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* ACTIONS (Toggle + Mobile Menu) */}
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleTheme} 
            className="p-2 rounded-full hover:bg-white/10 text-arcRed transition-transform hover:rotate-12"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white hover:text-arcRed transition"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* MOBILE DROPDOWN */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full mt-2 glass-panel flex flex-col p-4 md:hidden animate-in slide-in-from-top-5">
            {navItems.map((item) => (
              <Link 
                key={item}
                to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                className="py-3 px-4 hover:bg-white/5 rounded-lg text-sm font-bold tracking-wider text-white border-b border-white/5 last:border-0"
                onClick={() => setIsOpen(false)}
              >
                {item.toUpperCase()}
              </Link>
            ))}
          </div>
        )}

      </div>
    </nav>
  );
};

export default Navbar;