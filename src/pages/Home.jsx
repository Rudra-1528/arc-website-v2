import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Cpu, Users, Radio, Anchor, Globe } from 'lucide-react';
import arcLogo from '../assets/arc-favicon.jpg';

const Home = () => {
  // SUPER HOVER EFFECT FOR CARDS
  const hoverEffect = {
    scale: 1.2,
    zIndex: 50,
    borderColor: "rgba(193, 39, 45, 0.8)",
    boxShadow: "0 20px 50px rgba(0,0,0,0.8)",
    backgroundColor: "rgba(20, 20, 25, 0.95)",
    transition: { type: "spring", stiffness: 300, damping: 20 }
  };

  // The Arrow Button Style (Reusable Class)
  const arrowBtnClass = "p-3 rounded-full border border-white/20 hover:bg-arcRed hover:border-arcRed transition-all text-white";

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-arcRed/20 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto">
        
        {/* HERO TITLE */}
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-4 tracking-tight"
          >
            AUTONOMOUS <br/>
            <span className="text-arcRed">ROBOTICS CENTER</span>
          </motion.h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Where Academic Potential Meets Industrial Innovation.
          </p>
        </div>

        {/* --- BENTO GRID DASHBOARD --- */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-5 h-auto md:h-[600px] mb-32 relative">
          
          {/* 1. RRU Block (Large Left) */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={hoverEffect}
            className="glass-panel md:col-span-2 md:row-span-2 p-8 flex flex-col justify-between relative overflow-hidden group cursor-pointer"
          >
            <div className="absolute top-4 right-4 bg-arcRed/20 p-2 rounded-lg"><Shield className="text-arcRed" size={24} /></div>
            
            {/* Content at Bottom */}
            <div className="mt-auto relative z-10 flex items-end justify-between">
              <div>
                <h3 className="text-3xl font-bold mb-2 text-white">RRU Infrastructure</h3>
                <p className="text-slate-400 text-sm max-w-xs">Rashtriya Raksha University: The backbone of national security research.</p>
              </div>
              {/* ARROW BUTTON ADDED HERE */}
              <a href="https://rru.ac.in" target="_blank" rel="noreferrer" className={arrowBtnClass}>
                <ArrowRight size={20}/>
              </a>
            </div>
          </motion.div>

          {/* 2. Pilots Block (Small Top Right) */}
          <motion.div 
             initial={{ opacity: 0, y: -50 }}
             whileInView={{ opacity: 1, y: 0 }}
             whileHover={hoverEffect}
             transition={{ delay: 0.1 }}
             className="glass-panel md:col-span-1 md:row-span-1 p-6 flex flex-col justify-between relative cursor-pointer"
          >
             <div className="flex items-center justify-center pt-2">
                <Radio className="text-arcRed mb-2" size={32} />
             </div>
             <div className="flex items-end justify-between w-full mt-2">
                <h3 className="font-bold text-lg text-white leading-tight">Drone<br/>Pilots</h3>
                {/* ARROW BUTTON ADDED HERE */}
                <Link to="/applications" className={arrowBtnClass}>
                    <ArrowRight size={20} />
                </Link>
             </div>
          </motion.div>

          {/* 3. Trinnovate Block (Tall Right) */}
          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             whileHover={hoverEffect}
             transition={{ delay: 0.2 }}
             className="glass-panel md:col-span-1 md:row-span-2 p-6 flex flex-col justify-between relative cursor-pointer"
          >
             <div className="bg-slate-700/50 w-10 h-10 rounded-full flex items-center justify-center"><Cpu size={20} className="text-white" /></div>
             
             <div className="flex items-end justify-between">
                <div>
                    <h3 className="text-2xl font-bold text-white">Trinnovate</h3>
                    <p className="text-xs text-slate-400 mt-1">Industrial<br/>Guidance</p>
                </div>
                {/* ARROW BUTTON ADDED HERE */}
                <a href="https://trinnovate.in" target="_blank" rel="noreferrer" className={arrowBtnClass}>
                    <ArrowRight size={20} />
                </a>
             </div>
          </motion.div>

          {/* 4. CENTER CIRCLE (Logo) */}
          <motion.div 
            className="hidden md:flex md:col-span-1 md:row-span-1 relative items-center justify-center z-0"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
          >
            <div className="relative w-full h-full flex items-center justify-center">
                {[0, 1, 2].map((index) => (
                  <motion.div
                    key={index}
                    className="absolute border border-arcRed/50 rounded-full -z-10"
                    style={{ width: '60%', height: '60%' }}
                    animate={{ scale: [1, 3.5], opacity: [0.9, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeOut", delay: index * 0.8 }}
                  />
                ))}
                <img src={arcLogo} alt="ARC Shield" className="w-52 h-52 object-contain relative z-10 drop-shadow-2xl" />
            </div>
          </motion.div>

          {/* 5. News Snippet (Bottom Wide) */}
          <motion.div 
             initial={{ opacity: 0, y: 50 }}
             whileInView={{ opacity: 1, y: 0 }}
             whileHover={hoverEffect}
             transition={{ delay: 0.3 }}
             className="glass-panel md:col-span-2 md:row-span-1 p-6 flex items-center justify-between cursor-pointer"
          >
             <div>
                <span className="text-xs font-bold text-arcRed bg-arcRed/10 px-2 py-1 rounded mb-2 inline-block">LATEST</span>
                <h3 className="text-lg font-bold text-white">New Nano Drone Prototype</h3>
                <p className="text-slate-400 text-xs">Testing successful at Lavad campus.</p>
             </div>
             {/* ARROW BUTTON (Already Existed) */}
             <Link to="/news" className={arrowBtnClass}>
                <ArrowRight size={20} />
             </Link>
          </motion.div>

           {/* 6. Student Team (Bottom Right) */}
           <motion.div 
             whileHover={hoverEffect}
             className="glass-panel md:col-span-2 md:row-span-1 p-6 flex items-center justify-between cursor-pointer"
          >
             <div className="flex items-center gap-4">
                 <div className="bg-slate-700/50 p-3 rounded-full"><Users size={24} /></div>
                 <div>
                     <h3 className="text-xl font-bold text-white">Student R&D</h3>
                     <p className="text-slate-400 text-sm">Meet the innovators.</p>
                 </div>
             </div>
             {/* ARROW BUTTON ADDED HERE */}
             <Link to="/team" className={arrowBtnClass}>
                <ArrowRight size={20} />
             </Link>
          </motion.div>
        </div>


        {/* APPLICATIONS SECTION */}
        <div className="mb-32">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Key <span className="text-arcRed">Applications</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Apps Cards also get the hover effect */}
                <motion.div whileHover={hoverEffect} className="glass-panel p-8 text-center border-t-4 border-t-arcRed cursor-pointer">
                    <div className="w-16 h-16 bg-arcRed/10 rounded-full flex items-center justify-center mx-auto mb-6"><Anchor className="text-arcRed" size={32} /></div>
                    <h3 className="text-xl font-bold mb-4 text-white">Drone Architecture</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">Developing robust and scalable frameworks for modern drone integrations.</p>
                </motion.div>

                <motion.div whileHover={hoverEffect} className="glass-panel p-8 text-center border-t-4 border-t-blue-500 cursor-pointer">
                    <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-6"><Globe className="text-blue-500" size={32} /></div>
                    <h3 className="text-xl font-bold mb-4 text-white">Ground Control</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">Creating advanced software for sophisticated drone command and control.</p>
                </motion.div>

                <motion.div whileHover={hoverEffect} className="glass-panel p-8 text-center border-t-4 border-t-arcRed cursor-pointer">
                    <div className="w-16 h-16 bg-arcRed/10 rounded-full flex items-center justify-center mx-auto mb-6"><Shield className="text-arcRed" size={32} /></div>
                    <h3 className="text-xl font-bold mb-4 text-white">Counter-Drone</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">Engineering systems to detect, track, and neutralize drone-based threats.</p>
                </motion.div>
            </div>
        </div>

        {/* PARTNERS */}
        <div className="text-center opacity-70 hover:opacity-100 transition-opacity">
            <h2 className="text-sm font-bold tracking-widest text-slate-500 uppercase mb-8">In Association With</h2>
            <div className="flex justify-center gap-8 flex-wrap">
                <div className="glass-panel px-8 py-3 flex items-center gap-2"><Shield className="text-blue-500" size={20}/> <span className="font-bold text-white">RRU</span></div>
                <div className="glass-panel px-8 py-3 flex items-center gap-2"><Cpu className="text-arcRed" size={20}/> <span className="font-bold text-white">TRINNOVATE</span></div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Home;