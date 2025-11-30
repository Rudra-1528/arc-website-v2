import React from 'react';
import { MapPin, Mail, Phone, Twitter, Linkedin, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative mt-20 border-t border-white/10 bg-black/20 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 bg-arcRed rounded-full flex items-center justify-center font-bold text-white">A</div>
              <span className="text-xl font-bold tracking-tighter text-white">ARC</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Autonomous Robotics Center.<br/>
              Bridging academic potential with industrial innovation in defense technology.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="/" className="hover:text-arcRed transition">Home</a></li>
              <li><a href="/applications" className="hover:text-arcRed transition">Applications</a></li>
              <li><a href="/news" className="hover:text-arcRed transition">News & Updates</a></li>
              <li><a href="/team" className="hover:text-arcRed transition">Our Team</a></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="font-bold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="text-arcRed shrink-0" size={18} />
                <span>Seva Kendra, Rashtriya Raksha University,<br/>Lavad, Gujarat 382305</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-arcRed shrink-0" size={18} />
                <a href="mailto:arc.trinnovate@rru.ac.in" className="hover:text-white transition">arc.trinnovate@rru.ac.in</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-arcRed shrink-0" size={18} />
                <span>+91 73829 59704</span>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a key={i} href="#" className="p-2 bg-white/5 rounded-full hover:bg-arcRed hover:text-white transition">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 text-center text-xs text-slate-500">
          <p>© 2025 ARC - Trinnovate. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;